System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, SkeletalAnimation, Button, AnimationClip, Label, Enum, Animation, _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _crd, ccclass, property, MatchMode, AutoOneShotButtons;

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

      _cclegacy._RF.push({}, "038f650qF1MxL+ldqfToAzU", "AutoOneShotButtons", undefined);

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
        tooltip: '要触发的按钮（按需拖入多个）'
      }), _dec4 = property({
        type: Enum(MatchMode),
        tooltip: '匹配策略：智能/严格/按顺序'
      }), _dec5 = property({
        tooltip: '动画切换的交叉时间(秒)'
      }), _dec(_class = (_class2 = class AutoOneShotButtons extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "skel", _descriptor, this);

          _initializerDefineProperty(this, "buttons", _descriptor2, this);

          _initializerDefineProperty(this, "matchMode", _descriptor3, this);

          _initializerDefineProperty(this, "fade", _descriptor4, this);

          this._map = new Map();
          // Button → clipName
          this._handlers = new Map();
          // 保存监听以便移除
          this._busy = false;
          this._playing = '';
        }

        onEnable() {
          var _this = this;

          this.buildMap();

          var _loop = function _loop(b) {
            if (!b) return 1; // continue

            var h = () => _this.onBtn(b);

            b.node.on(Button.EventType.CLICK, h, _this);

            _this._handlers.set(b, h);
          };

          for (var b of this.buttons) {
            if (_loop(b)) continue;
          }
        }

        onDisable() {
          var _this$skel;

          for (var [b, h] of this._handlers) {
            b == null || b.node.off(Button.EventType.CLICK, h, this);
          }

          this._handlers.clear();

          (_this$skel = this.skel) == null || _this$skel.off(Animation.EventType.FINISHED, this.onFinished, this);
        } // —— 点击 —— //


        onBtn(b) {
          if (!this.skel || this._busy) return;
          var clipName = this._map.get(b) || this.pickClipForButton(b);

          if (!clipName) {
            var _b$node;

            console.warn('[AutoOneShotButtons] 未为按钮匹配到动画：', b == null || (_b$node = b.node) == null ? void 0 : _b$node.name);
            return;
          }

          this.playOnce(clipName);
        } // —— 播放一次，播完自动停止 —— //


        playOnce(name) {
          if (!this.skel) return; // 先拿到/创建状态，再设置“只播一遍”

          var st = this.skel.getState(name);

          if (!st) {
            console.warn('[AutoOneShotButtons] 找不到动画：', name);
            return;
          }

          st.wrapMode = AnimationClip.WrapMode.Normal;
          st.repeatCount = 1;
          this._busy = true;
          this._playing = name;
          this.skel.off(Animation.EventType.FINISHED, this.onFinished, this);
          this.skel.on(Animation.EventType.FINISHED, this.onFinished, this);
          this.skel.crossFade(name, this.fade);
        }

        onFinished(_type, state) {
          var _this$skel2;

          if (!state || state.name !== this._playing) return;
          this._busy = false;
          this._playing = '';
          (_this$skel2 = this.skel) == null || _this$skel2.off(Animation.EventType.FINISHED, this.onFinished, this); // 不回 idle，不 stop；保持结束姿势
        } // —— 建立 按钮→动画 的映射 —— //


        buildMap() {
          this._map.clear();

          for (var i = 0; i < this.buttons.length; i++) {
            var b = this.buttons[i];
            var name = this.pickClipForButton(b, i);
            if (name) this._map.set(b, name);
          }
        }

        pickClipForButton(b, index) {
          if (index === void 0) {
            index = 0;
          }

          if (!b || !this.skel) return '';
          var clips = this.skel.clips || [];
          if (!clips.length) return '';
          var btnKey = this.getButtonKey(b).toLowerCase(); // 例如 "earshake"

          var cand = this.makeCandidates(btnKey); // ["earshake", "earshake.animation", ...]
          // 1) 严格 / 智能 的“相等”匹配（忽略大小写）

          if (this.matchMode === MatchMode.EXACT || this.matchMode === MatchMode.SMART) {
            var _loop2 = function _loop2() {
              var n = c.name.toLowerCase();
              if (cand.some(k => k === n)) return {
                v: c.name
              };
            },
                _ret;

            for (var c of clips) {
              _ret = _loop2();
              if (_ret) return _ret.v;
            }
          } // 2) 智能的“包含”匹配


          if (this.matchMode === MatchMode.SMART) {
            for (var _c of clips) {
              var n = _c.name.toLowerCase();

              if (n.includes(btnKey) || btnKey.includes(n)) return _c.name;
            }
          } // 3) 兜底：按顺序


          if (this.matchMode === MatchMode.BY_ORDER || this.matchMode === MatchMode.SMART) {
            var clip = clips[Math.min(index, clips.length - 1)];
            return (clip == null ? void 0 : clip.name) || '';
          }

          return '';
        }

        getButtonKey(b) {
          // 优先用按钮下的 Label 文本；没有就用节点名
          var label = b.node.getComponentInChildren(Label);
          var text = ((label == null ? void 0 : label.string) || '').trim();
          if (text) return text;
          return b.node.name.trim();
        }

        makeCandidates(base) {
          var noExt = base.replace(/\.animation$/i, '');
          return [base, noExt, noExt + '.animation', base + '.animation'].map(s => s.toLowerCase());
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "skel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "buttons", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "matchMode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return MatchMode.SMART;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "fade", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.15;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=22169e46075de70b0afc4b31c658414f63b51f81.js.map