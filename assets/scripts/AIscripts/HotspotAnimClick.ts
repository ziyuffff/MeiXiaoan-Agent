// assets/scripts/HotspotAnimClick.ts
// 点击 3D 模型指定部位 → 播放对应动画
// 用法：
// 1) 在耳朵/头/手等节点上添加 Collider（Sphere/Box，或用 node+radius 近邻判定）。
// 2) 将本组件挂到任意常驻节点（例如 Canvas / scene）。
// 3) 在 Inspector：worldCam 指向 3D 相机；animation 或 skelAnim 指向模型动画组件；
//    在 hotspots 数组中为每个部位配置 collider（或 node+radius）与 animState。

import {
  _decorator, Component, Camera, input, Input, EventTouch, EventMouse,
  geometry, PhysicsSystem, Collider, Node, Animation, SkeletalAnimation, Vec3
} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('HotspotSpec')
export class HotspotSpec {
  @property({ tooltip: '备注名（耳朵/头/手等）' })
  name = '';

  // 方式 A：Collider 命中（优先）
  @property({ type: Collider, tooltip: '优先：直接命中该 Collider（Sphere/Box 等）' })
  collider: Collider | null = null;

  // 方式 B：近邻判定（无 Collider 时）
  @property({ type: Node, tooltip: '用于近邻命中的节点（骨骼或能随骨骼移动的子节点）' })
  node: Node | null = null;

  @property({ tooltip: '近邻半径（米），仅在未设置 collider 时生效' })
  radius = 0.12;

  @property({ tooltip: '要播放的动画状态名（与 Animation/SkeletalAnimation 的 clip/state 同名）' })
  animState = '';

  @property({ tooltip: '点击冷却（秒），防止连点' })
  cooldown = 0.2;

  // 运行时
  _coolUntil = 0;
}

@ccclass('HotspotAnimClick')
export class HotspotAnimClick extends Component {
  @property({ type: Camera, tooltip: '渲染 3D 的相机（Main/WorldCam）。必须手动赋值。' })
  worldCam: Camera | null = null;

  @property({ type: [HotspotSpec], tooltip: '点击映射表（每个可点击部位一条）' })
  hotspots: HotspotSpec[] = [];

  @property({ type: Animation, tooltip: '模型上的 Animation（与 SkeletalAnimation 二选一赋值）' })
  animation: Animation | null = null;

  @property({ type: SkeletalAnimation, tooltip: '或：SkeletalAnimation（与 Animation 二选一赋值）' })
  skelAnim: SkeletalAnimation | null = null;

  @property({ tooltip: '动画交叉时间（秒）' })
  fade = 0.15;

  @property({ tooltip: '可选：自动回到该 Idle 状态名（留空不回）' })
  idleState = '';

  @property({ tooltip: '自动回到 Idle 的延迟（秒）' })
  idleDelay = 0;

  private _ray = new geometry.Ray();

  onEnable() {
    input.on(Input.EventType.TOUCH_START, this.onTouch, this);
    input.on(Input.EventType.MOUSE_DOWN, this.onMouse, this);
  }

  onDisable() {
    input.off(Input.EventType.TOUCH_START, this.onTouch, this);
    input.off(Input.EventType.MOUSE_DOWN, this.onMouse, this);
  }

  // —— 事件入口 —— //
  private onTouch(e: EventTouch) {
    const p = e.getLocation();
    this.processAt(p.x, p.y);
  }

  private onMouse(e: EventMouse) {
    const p = e.getLocation();
    this.processAt(p.x, p.y);
  }

  private processAt(px: number, py: number) {
    const cam = this.worldCam;
    if (!cam) {
      // 必须手动赋值 worldCam
      // eslint-disable-next-line no-console
      console.warn('[HotspotAnimClick] worldCam 未赋值，点击无效。');
      return;
    }

    // 屏幕点 → 3D 射线
    cam.screenPointToRay(px, py, this._ray);

    // 先用物理射线命中 Collider
    let chosen: HotspotSpec | null = this.pickByPhysics();

    // 命不中再用“射线到点距离 < 半径”的近邻判定
    if (!chosen) chosen = this.pickByNearest();

    if (chosen && this.tryCooldown(chosen)) {
      this.play(chosen.animState);
    }
if (chosen) console.log('[Hotspot] hit:', chosen.name);


  }

  // —— 命中优先：Collider —— //
private pickByPhysics(): HotspotSpec | null {
  const ps = PhysicsSystem.instance;
  if (!ps) return null;

  // 3.8.x 用 raycast，命中结果在 ps.raycastResults
  // 参数：ray, layerMask, maxDistance, queryTrigger(包含触发器)
  const hitAny = ps.raycast(this._ray, 0xffffffff, Number.MAX_VALUE, true);
  if (!hitAny) return null;

  let best: { s: HotspotSpec; d: number } | null = null;
  for (const r of ps.raycastResults) {
    const spec = this.hotspots.find(h => h.collider && h.collider === r.collider);
    if (spec && (!best || r.distance < best.d)) {
      best = { s: spec, d: r.distance };
    }
  }
  return best?.s ?? null;
}

  // —— 兜底：近邻判定（无 Collider 或未命中）—— //
  private pickByNearest(): HotspotSpec | null {
    let best: { s: HotspotSpec; d: number } | null = null;
    for (const h of this.hotspots) {
      if (!h.node) continue;
      const d = this.distanceRayToPoint(this._ray, h.node.worldPosition);
      if (d <= h.radius) {
        if (!best || d < best.d) best = { s: h, d };
      }
    }
    return best?.s ?? null;
  }

  // 射线到空间点最短距离
  private distanceRayToPoint(ray: geometry.Ray, pt: Readonly<Vec3>): number {
    const o = ray.o, d = ray.d; // d 已单位化
    const opx = pt.x - o.x, opy = pt.y - o.y, opz = pt.z - o.z;
    const t = opx * d.x + opy * d.y + opz * d.z; // 投影长度
    const nx = o.x + d.x * t, ny = o.y + d.y * t, nz = o.z + d.z * t;
    const dx = pt.x - nx, dy = pt.y - ny, dz = pt.z - nz;
    return Math.hypot(dx, dy, dz);
  }

  // 冷却判断
  private tryCooldown(h: HotspotSpec): boolean {
    const now = performance.now() * 0.001;
    if (now < h._coolUntil) return false;
    h._coolUntil = now + Math.max(0, h.cooldown);
    return true;
  }

  // 播放动画（Animation / SkeletalAnimation 二选一）
  private play(state: string) {
    if (!state) return;

    let ok = false;
    if (this.animation && this.animation.getState(state)) {
      this.animation.crossFade(state, this.fade);
      ok = true;
    } else if (this.skelAnim && this.skelAnim.getState(state)) {
      this.skelAnim.crossFade(state, this.fade);
      ok = true;
    } else {
      // eslint-disable-next-line no-console
      console.warn('[HotspotAnimClick] 未找到动画组件或状态名不存在：', state);
    }

    if (ok && this.idleState && this.idleDelay > 0) {
      this.scheduleOnce(() => this.play(this.idleState), this.idleDelay);
    }
  }
}
