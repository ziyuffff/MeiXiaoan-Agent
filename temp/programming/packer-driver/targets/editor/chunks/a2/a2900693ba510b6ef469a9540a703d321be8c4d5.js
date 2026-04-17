System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, SkeletalAnimation, Button, AnimationClip, Label, Enum, Animation, _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, MatchMode, AutoOneShotButtons;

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
      SkeletalAnimation = _cc.SkeletalAnimation;
      Button = _cc.Button;
      AnimationClip = _cc.AnimationClip;
      Label = _cc.Label;
      Enum = _cc.Enum;
      Animation = _cc.Animation;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "4f9b7NWF2pERoGo+sq4WkaW", "OneShotAnimButton", undefined);

      __checkObsolete__(['_decorator', 'Component', 'SkeletalAnimation', 'Button', 'AnimationClip', 'Label', 'Enum', 'Animation']);

      ({
        ccclass,
        property
      } = _decorator);

      MatchMode = /*#__PURE__*/function (MatchMode) {
        MatchMode[MatchMode["SMART"] = 0] = "SMART";
        MatchMode[MatchMode["EXACT"] = 1] = "EXACT";
        MatchMode[MatchMode["BY_ORDER"] = 2] = "BY_ORDER";
        return MatchMode;
      }(MatchMode || {});

      _export("AutoOneShotButtons", AutoOneShotButtons = (_dec = ccclass('AutoOneShotButtons'), _dec2 = property({
        type: SkeletalAnimation,
        tooltip: '模型上的 SkeletalAnimation'
      }), _dec3 = property({
        type: [Button],
        tooltip: '要触发的一组按钮（拖入即可）'
      }), _dec4 = property({
        type: Enum(MatchMode),
        tooltip: '匹配策略：智能/严格/按顺序'
      }), _dec(_class = (_class2 = class AutoOneShotButtons extends Component {
        constructor(...args) {
          super(...args);

          _initializerDefineProperty(this, "skel", _descriptor, this);

          _initializerDefineProperty(this, "buttons", _descriptor2, this);

          _initializerDefineProperty(this, "matchMode", _descriptor3, this);

          this._map = new Map();
          // Button → clipName
          this._handlers = new Map();
          // 保存监听以便移除
          this._busy = false;
          this._playing = '';
        }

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
          var _this$skel;

          for (const [b, h] of this._handlers) b == null || b.node.off(Button.EventType.CLICK, h, this);

          this._handlers.clear();

          (_this$skel = this.skel) == null || _this$skel.off(Animation.EventType.FINISHED, this.onFinished, this);
        } // —— 点击按钮 —— //


        onBtn(b) {
          if (!this.skel || this._busy) return;
          const clipName = this._map.get(b) || this.pickClipForButton(b);

          if (!clipName) {
            var _b$node;

            console.warn('[AutoOneShotButtons] 未匹配到动画：', b == null || (_b$node = b.node) == null ? void 0 : _b$node.name);
            return;
          }

          this.playOnceNoBlend(clipName);
        }
        /** 只播放一遍、无混合，不回 idle，播完自动停止（保持结束姿势） */


        playOnceNoBlend(name) {
          if (!this.skel) return;
          const st = this.skel.getState(name);

          if (!st) {
            console.warn('[AutoOneShotButtons] 找不到动画：', name);
            return;
          } // 关键：只播一遍


          st.wrapMode = AnimationClip.WrapMode.Normal;
          st.repeatCount = 1; // 先停止其它状态，清零权重，避免与残留状态叠加产生“重影”

          for (const s of this.skel.getStates()) {
            if (s !== st) {
              s.stop();
              s.weight = 0;
            }
          } // 确保目标状态从头播放、权重为 1


          st.time = 0;
          st.weight = 1;
          this._busy = true;
          this._playing = name;
          this.skel.off(Animation.EventType.FINISHED, this.onFinished, this);
          this.skel.on(Animation.EventType.FINISHED, this.onFinished, this); // 不用 crossFade，直接 play，彻底避免混合残留

          this.skel.play(name);
        }

        onFinished(_type, state) {
          var _this$skel2;

          if (!state || state.name !== this._playing) return; // 只处理当前这一条

          this._busy = false;
          this._playing = '';
          (_this$skel2 = this.skel) == null || _this$skel2.off(Animation.EventType.FINISHED, this.onFinished, this); // 不回 idle，不 stop；保持结束姿势即可
        } // —— 建立 按钮→动画 的映射 —— //


        buildMap() {
          this._map.clear();

          for (let i = 0; i < this.buttons.length; i++) {
            const b = this.buttons[i];
            const name = this.pickClipForButton(b, i);
            if (name) this._map.set(b, name);
          }
        }

        pickClipForButton(b, index = 0) {
          if (!b || !this.skel) return '';
          const clips = this.skel.clips || [];
          if (!clips.length) return '';
          const btnKey = this.getButtonKey(b).toLowerCase(); // 如 "earshake"

          const cand = this.makeCandidates(btnKey); // ["earshake", "earshake.animation", ...]
          // 1) 严格/智能的相等匹配（忽略大小写）

          if (this.matchMode === MatchMode.EXACT || this.matchMode === MatchMode.SMART) {
            for (const c of clips) {
              const n = c.name.toLowerCase();
              if (cand.some(k => k === n)) return c.name;
            }
          } // 2) 智能的包含匹配


          if (this.matchMode === MatchMode.SMART) {
            for (const c of clips) {
              const n = c.name.toLowerCase();
              if (n.includes(btnKey) || btnKey.includes(n)) return c.name;
            }
          } // 3) 兜底：按顺序


          if (this.matchMode === MatchMode.BY_ORDER || this.matchMode === MatchMode.SMART) {
            const clip = clips[Math.min(index, clips.length - 1)];
            return (clip == null ? void 0 : clip.name) || '';
          }

          return '';
        }

        getButtonKey(b) {
          const label = b.node.getComponentInChildren(Label);
          const text = ((label == null ? void 0 : label.string) || '').trim();
          return text || b.node.name.trim();
        }

        makeCandidates(base) {
          const noExt = base.replace(/\.animation$/i, '');
          return [base, noExt, noExt + '.animation', base + '.animation'].map(s => s.toLowerCase());
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "skel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "buttons", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return [];
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "matchMode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return MatchMode.SMART;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=a2900693ba510b6ef469a9540a703d321be8c4d5.js.map