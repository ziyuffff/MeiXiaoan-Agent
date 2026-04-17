System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Camera, input, Input, geometry, PhysicsSystem, Collider, Node, Animation, SkeletalAnimation, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _class4, _class5, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _crd, ccclass, property, HotspotSpec, HotspotAnimClick;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Camera = _cc.Camera;
      input = _cc.input;
      Input = _cc.Input;
      geometry = _cc.geometry;
      PhysicsSystem = _cc.PhysicsSystem;
      Collider = _cc.Collider;
      Node = _cc.Node;
      Animation = _cc.Animation;
      SkeletalAnimation = _cc.SkeletalAnimation;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "affb52kNMhFPrqh5RtxbqgS", "HotspotAnimClick", undefined); // assets/scripts/HotspotAnimClick.ts
      // 点击 3D 模型指定部位 → 播放对应动画
      // 用法：
      // 1) 在耳朵/头/手等节点上添加 Collider（Sphere/Box，或用 node+radius 近邻判定）。
      // 2) 将本组件挂到任意常驻节点（例如 Canvas / scene）。
      // 3) 在 Inspector：worldCam 指向 3D 相机；animation 或 skelAnim 指向模型动画组件；
      //    在 hotspots 数组中为每个部位配置 collider（或 node+radius）与 animState。


      __checkObsolete__(['_decorator', 'Component', 'Camera', 'input', 'Input', 'EventTouch', 'EventMouse', 'geometry', 'PhysicsSystem', 'Collider', 'Node', 'Animation', 'SkeletalAnimation', 'Vec3']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("HotspotSpec", HotspotSpec = (_dec = ccclass('HotspotSpec'), _dec2 = property({
        tooltip: '备注名（耳朵/头/手等）'
      }), _dec3 = property({
        type: Collider,
        tooltip: '优先：直接命中该 Collider（Sphere/Box 等）'
      }), _dec4 = property({
        type: Node,
        tooltip: '用于近邻命中的节点（骨骼或能随骨骼移动的子节点）'
      }), _dec5 = property({
        tooltip: '近邻半径（米），仅在未设置 collider 时生效'
      }), _dec6 = property({
        tooltip: '要播放的动画状态名（与 Animation/SkeletalAnimation 的 clip/state 同名）'
      }), _dec7 = property({
        tooltip: '点击冷却（秒），防止连点'
      }), _dec(_class = (_class2 = class HotspotSpec {
        constructor() {
          _initializerDefineProperty(this, "name", _descriptor, this);

          // 方式 A：Collider 命中（优先）
          _initializerDefineProperty(this, "collider", _descriptor2, this);

          // 方式 B：近邻判定（无 Collider 时）
          _initializerDefineProperty(this, "node", _descriptor3, this);

          _initializerDefineProperty(this, "radius", _descriptor4, this);

          _initializerDefineProperty(this, "animState", _descriptor5, this);

          _initializerDefineProperty(this, "cooldown", _descriptor6, this);

          // 运行时
          this._coolUntil = 0;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "name", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "collider", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "node", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "radius", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.12;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "animState", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "cooldown", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.2;
        }
      })), _class2)) || _class));

      _export("HotspotAnimClick", HotspotAnimClick = (_dec8 = ccclass('HotspotAnimClick'), _dec9 = property({
        type: Camera,
        tooltip: '渲染 3D 的相机（Main/WorldCam）。必须手动赋值。'
      }), _dec10 = property({
        type: [HotspotSpec],
        tooltip: '点击映射表（每个可点击部位一条）'
      }), _dec11 = property({
        type: Animation,
        tooltip: '模型上的 Animation（与 SkeletalAnimation 二选一赋值）'
      }), _dec12 = property({
        type: SkeletalAnimation,
        tooltip: '或：SkeletalAnimation（与 Animation 二选一赋值）'
      }), _dec13 = property({
        tooltip: '动画交叉时间（秒）'
      }), _dec14 = property({
        tooltip: '可选：自动回到该 Idle 状态名（留空不回）'
      }), _dec15 = property({
        tooltip: '自动回到 Idle 的延迟（秒）'
      }), _dec8(_class4 = (_class5 = class HotspotAnimClick extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "worldCam", _descriptor7, this);

          _initializerDefineProperty(this, "hotspots", _descriptor8, this);

          _initializerDefineProperty(this, "animation", _descriptor9, this);

          _initializerDefineProperty(this, "skelAnim", _descriptor10, this);

          _initializerDefineProperty(this, "fade", _descriptor11, this);

          _initializerDefineProperty(this, "idleState", _descriptor12, this);

          _initializerDefineProperty(this, "idleDelay", _descriptor13, this);

          this._ray = new geometry.Ray();
        }

        onEnable() {
          input.on(Input.EventType.TOUCH_START, this.onTouch, this);
          input.on(Input.EventType.MOUSE_DOWN, this.onMouse, this);
        }

        onDisable() {
          input.off(Input.EventType.TOUCH_START, this.onTouch, this);
          input.off(Input.EventType.MOUSE_DOWN, this.onMouse, this);
        } // —— 事件入口 —— //


        onTouch(e) {
          var p = e.getLocation();
          this.processAt(p.x, p.y);
        }

        onMouse(e) {
          var p = e.getLocation();
          this.processAt(p.x, p.y);
        }

        processAt(px, py) {
          var cam = this.worldCam;

          if (!cam) {
            // 必须手动赋值 worldCam
            // eslint-disable-next-line no-console
            console.warn('[HotspotAnimClick] worldCam 未赋值，点击无效。');
            return;
          } // 屏幕点 → 3D 射线


          cam.screenPointToRay(px, py, this._ray); // 先用物理射线命中 Collider

          var chosen = this.pickByPhysics(); // 命不中再用“射线到点距离 < 半径”的近邻判定

          if (!chosen) chosen = this.pickByNearest();

          if (chosen && this.tryCooldown(chosen)) {
            this.play(chosen.animState);
          }

          if (chosen) console.log('[Hotspot] hit:', chosen.name);
        } // —— 命中优先：Collider —— //


        pickByPhysics() {
          var _this = this,
              _best$s,
              _best;

          var ps = PhysicsSystem.instance;
          if (!ps) return null; // 3.8.x 用 raycast，命中结果在 ps.raycastResults
          // 参数：ray, layerMask, maxDistance, queryTrigger(包含触发器)

          var hitAny = ps.raycast(this._ray, 0xffffffff, Number.MAX_VALUE, true);
          if (!hitAny) return null;
          var best = null;

          var _loop = function _loop(r) {
            var spec = _this.hotspots.find(h => h.collider && h.collider === r.collider);

            if (spec && (!best || r.distance < best.d)) {
              best = {
                s: spec,
                d: r.distance
              };
            }
          };

          for (var r of ps.raycastResults) {
            _loop(r);
          }

          return (_best$s = (_best = best) == null ? void 0 : _best.s) != null ? _best$s : null;
        } // —— 兜底：近邻判定（无 Collider 或未命中）—— //


        pickByNearest() {
          var _best$s2, _best2;

          var best = null;

          for (var h of this.hotspots) {
            if (!h.node) continue;
            var d = this.distanceRayToPoint(this._ray, h.node.worldPosition);

            if (d <= h.radius) {
              if (!best || d < best.d) best = {
                s: h,
                d
              };
            }
          }

          return (_best$s2 = (_best2 = best) == null ? void 0 : _best2.s) != null ? _best$s2 : null;
        } // 射线到空间点最短距离


        distanceRayToPoint(ray, pt) {
          var o = ray.o,
              d = ray.d; // d 已单位化

          var opx = pt.x - o.x,
              opy = pt.y - o.y,
              opz = pt.z - o.z;
          var t = opx * d.x + opy * d.y + opz * d.z; // 投影长度

          var nx = o.x + d.x * t,
              ny = o.y + d.y * t,
              nz = o.z + d.z * t;
          var dx = pt.x - nx,
              dy = pt.y - ny,
              dz = pt.z - nz;
          return Math.hypot(dx, dy, dz);
        } // 冷却判断


        tryCooldown(h) {
          var now = performance.now() * 0.001;
          if (now < h._coolUntil) return false;
          h._coolUntil = now + Math.max(0, h.cooldown);
          return true;
        } // 播放动画（Animation / SkeletalAnimation 二选一）


        play(state) {
          if (!state) return;
          var ok = false;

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

      }, (_descriptor7 = _applyDecoratedDescriptor(_class5.prototype, "worldCam", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class5.prototype, "hotspots", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class5.prototype, "animation", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class5.prototype, "skelAnim", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class5.prototype, "fade", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.15;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class5.prototype, "idleState", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '';
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class5.prototype, "idleDelay", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      })), _class5)) || _class4));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=648e6b00d32266f6d4a85f11eea6080ff93cad20.js.map