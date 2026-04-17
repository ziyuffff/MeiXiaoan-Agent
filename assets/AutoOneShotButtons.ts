import {
  _decorator, Component, SkeletalAnimation, Button, AnimationClip,
  Label, Enum, Animation
} from 'cc';
const { ccclass, property } = _decorator;

enum MatchMode {
  SMART = 0,   // 智能匹配（按钮名/Label名 与 clip 名模糊匹配）
  EXACT = 1,   // 严格匹配（忽略大小写，必须相等）
  BY_ORDER = 2 // 按顺序：第1个按钮→第1个clip ...
}

@ccclass('AutoOneShotButtons')
export class AutoOneShotButtons extends Component {
  @property({ type: SkeletalAnimation, tooltip: '模型上的 SkeletalAnimation' })
  skel: SkeletalAnimation | null = null;

  @property({ type: [Button], tooltip: '要触发的按钮（按需拖入多个）' })
  buttons: Button[] = [];

  @property({ type: Enum(MatchMode), tooltip: '匹配策略：智能/严格/按顺序' })
  matchMode: MatchMode = MatchMode.SMART;

  @property({ tooltip: '动画切换的交叉时间(秒)' })
  fade = 0.15;

  private _map = new Map<Button, string>();      // Button → clipName
  private _handlers = new Map<Button, Function>(); // 保存监听以便移除
  private _busy = false;
  private _playing = '';

  onEnable() {
    this.buildMap();
    for (const b of this.buttons) {
      if (!b) continue;
      const h = () => this.onBtn(b);
      b.node.on(Button.EventType.CLICK, h, this);
      this._handlers.set(b, h);
    }
  }

  onDisable() {
    for (const [b, h] of this._handlers) {
      b?.node.off(Button.EventType.CLICK, h, this);
    }
    this._handlers.clear();
    this.skel?.off(Animation.EventType.FINISHED, this.onFinished, this);
  }

  // —— 点击 —— //
  private onBtn(b: Button) {
    if (!this.skel || this._busy) return;
    const clipName = this._map.get(b) || this.pickClipForButton(b);
    if (!clipName) {
      console.warn('[AutoOneShotButtons] 未为按钮匹配到动画：', b?.node?.name);
      return;
    }
    this.playOnce(clipName);
  }

  // —— 播放一次，播完自动停止 —— //
  private playOnce(name: string) {
    if (!this.skel) return;

    // 先拿到/创建状态，再设置“只播一遍”
    const st = this.skel.getState(name);
    if (!st) { console.warn('[AutoOneShotButtons] 找不到动画：', name); return; }
    st.wrapMode = AnimationClip.WrapMode.Normal;
    st.repeatCount = 1;

    this._busy = true;
    this._playing = name;

    this.skel.off(Animation.EventType.FINISHED, this.onFinished, this);
    this.skel.on(Animation.EventType.FINISHED, this.onFinished, this);
    this.skel.crossFade(name, this.fade);
  }

  private onFinished(_type?: any, state?: any) {
    if (!state || state.name !== this._playing) return;
    this._busy = false;
    this._playing = '';
    this.skel?.off(Animation.EventType.FINISHED, this.onFinished, this);
    // 不回 idle，不 stop；保持结束姿势
  }

  // —— 建立 按钮→动画 的映射 —— //
  private buildMap() {
    this._map.clear();
    for (let i = 0; i < this.buttons.length; i++) {
      const b = this.buttons[i];
      const name = this.pickClipForButton(b, i);
      if (name) this._map.set(b, name);
    }
  }

  private pickClipForButton(b: Button | null, index = 0): string | '' {
    if (!b || !this.skel) return '';
    const clips = this.skel.clips || [];
    if (!clips.length) return '';

    const btnKey = this.getButtonKey(b).toLowerCase(); // 例如 "earshake"
    const cand = this.makeCandidates(btnKey);          // ["earshake", "earshake.animation", ...]

    // 1) 严格 / 智能 的“相等”匹配（忽略大小写）
    if (this.matchMode === MatchMode.EXACT || this.matchMode === MatchMode.SMART) {
      for (const c of clips) {
        const n = c.name.toLowerCase();
        if (cand.some(k => k === n)) return c.name;
      }
    }

    // 2) 智能的“包含”匹配
    if (this.matchMode === MatchMode.SMART) {
      for (const c of clips) {
        const n = c.name.toLowerCase();
        if (n.includes(btnKey) || btnKey.includes(n)) return c.name;
      }
    }

    // 3) 兜底：按顺序
    if (this.matchMode === MatchMode.BY_ORDER || this.matchMode === MatchMode.SMART) {
      const clip = clips[Math.min(index, clips.length - 1)];
      return clip?.name || '';
    }

    return '';
  }

  private getButtonKey(b: Button): string {
    // 优先用按钮下的 Label 文本；没有就用节点名
    const label = b.node.getComponentInChildren(Label);
    const text = (label?.string || '').trim();
    if (text) return text;
    return b.node.name.trim();
  }

  private makeCandidates(base: string): string[] {
    const noExt = base.replace(/\.animation$/i, '');
    return [
      base,
      noExt,
      noExt + '.animation',
      base + '.animation',
    ].map(s => s.toLowerCase());
  }
}
