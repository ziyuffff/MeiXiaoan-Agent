import {
  _decorator, Component, SkeletalAnimation, Button, AnimationClip,
  Label, Enum, Animation
} from 'cc';
const { ccclass, property } = _decorator;

enum MatchMode {
  SMART = 0,   // 智能匹配（按钮名/Label文本 与 clip 名模糊匹配）
  EXACT = 1,   // 严格相等（忽略大小写）
  BY_ORDER = 2 // 按顺序：第1个按钮→第1个clip ...
}

@ccclass('AutoOneShotButtons')
export class AutoOneShotButtons extends Component {
  @property({ type: SkeletalAnimation, tooltip: '模型上的 SkeletalAnimation' })
  skel: SkeletalAnimation | null = null;

  @property({ type: [Button], tooltip: '要触发的一组按钮（拖入即可）' })
  buttons: Button[] = [];

  @property({ type: Enum(MatchMode), tooltip: '匹配策略：智能/严格/按顺序' })
  matchMode: MatchMode = MatchMode.SMART;

  private _map = new Map<Button, string>();       // Button → clipName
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
    for (const [b, h] of this._handlers) b?.node.off(Button.EventType.CLICK, h, this);
    this._handlers.clear();
    this.skel?.off(Animation.EventType.FINISHED, this.onFinished, this);
  }

  // —— 点击按钮 —— //
  private onBtn(b: Button) {
    if (!this.skel || this._busy) return;
    const clipName = this._map.get(b) || this.pickClipForButton(b);
    if (!clipName) { console.warn('[AutoOneShotButtons] 未匹配到动画：', b?.node?.name); return; }
    this.playOnceNoBlend(clipName);
  }

  /** 只播放一遍、无混合，不回 idle，播完自动停止（保持结束姿势） */
  private playOnceNoBlend(name: string) {
    if (!this.skel) return;

    const st = this.skel.getState(name);
    if (!st) { console.warn('[AutoOneShotButtons] 找不到动画：', name); return; }

    // 关键：只播一遍
    st.wrapMode = AnimationClip.WrapMode.Normal;
    st.repeatCount = 1;

    // 先停止其它状态，清零权重，避免与残留状态叠加产生“重影”
    for (const s of this.skel.getStates()) {
      if (s !== st) { s.stop(); s.weight = 0; }
    }
    // 确保目标状态从头播放、权重为 1
    st.time = 0;
    st.weight = 1;

    this._busy = true;
    this._playing = name;

    this.skel.off(Animation.EventType.FINISHED, this.onFinished, this);
    this.skel.on(Animation.EventType.FINISHED, this.onFinished, this);

    // 不用 crossFade，直接 play，彻底避免混合残留
    this.skel.play(name);
  }

  private onFinished(_type?: any, state?: any) {
    if (!state || state.name !== this._playing) return; // 只处理当前这一条
    this._busy = false;
    this._playing = '';
    this.skel?.off(Animation.EventType.FINISHED, this.onFinished, this);
    // 不回 idle，不 stop；保持结束姿势即可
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

    const btnKey = this.getButtonKey(b).toLowerCase(); // 如 "earshake"
    const cand = this.makeCandidates(btnKey);          // ["earshake", "earshake.animation", ...]

    // 1) 严格/智能的相等匹配（忽略大小写）
    if (this.matchMode === MatchMode.EXACT || this.matchMode === MatchMode.SMART) {
      for (const c of clips) {
        const n = c.name.toLowerCase();
        if (cand.some(k => k === n)) return c.name;
      }
    }
    // 2) 智能的包含匹配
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
    const label = b.node.getComponentInChildren(Label);
    const text = (label?.string || '').trim();
    return text || b.node.name.trim();
  }

  private makeCandidates(base: string): string[] {
    const noExt = base.replace(/\.animation$/i, '');
    return [base, noExt, noExt + '.animation', base + '.animation'].map(s => s.toLowerCase());
  }
}
