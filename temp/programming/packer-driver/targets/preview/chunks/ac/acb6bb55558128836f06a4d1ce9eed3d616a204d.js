System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, SkeletalAnimation, Button, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _crd, ccclass, property, AnimationButton;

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
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "038f650qF1MxL+ldqfToAzU", "animationbutton", undefined);

      __checkObsolete__(['_decorator', 'Component', 'SkeletalAnimation', 'Button', 'AnimationClip', 'CCString']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("AnimationButton", AnimationButton = (_dec = ccclass('AnimationButton'), _dec2 = property({
        tooltip: "默认播放的动画名称"
      }), _dec3 = property({
        type: Button,
        tooltip: 'earshake 按钮'
      }), _dec4 = property({
        type: Button,
        tooltip: 'handshake 按钮'
      }), _dec5 = property({
        type: Button,
        tooltip: 'headshake 按钮'
      }), _dec6 = property({
        type: Button,
        tooltip: 'stop 按钮'
      }), _dec(_class = (_class2 = class AnimationButton extends Component {
        constructor() {
          super(...arguments);
          // 声明引擎骨骼动画组件
          this.skeletalAnim = null;

          // 动画名称（需与 SkeletalAnimation 的 clips 中动画名称一致）
          _initializerDefineProperty(this, "defaultAnim", _descriptor, this);

          // 按钮绑定（示例）
          _initializerDefineProperty(this, "earshakeB", _descriptor2, this);

          _initializerDefineProperty(this, "handshakeB", _descriptor3, this);

          _initializerDefineProperty(this, "headshakeB", _descriptor4, this);

          _initializerDefineProperty(this, "stopB", _descriptor5, this);
        }

        start() {
          var _this$earshakeB, _this$handshakeB, _this$headshakeB, _this$stopB;

          // 获取骨骼动画组件
          this.skeletalAnim = this.getComponent(SkeletalAnimation); // 绑定按钮点击事件（可选链语法更安全）

          (_this$earshakeB = this.earshakeB) == null || _this$earshakeB.node.on(Button.EventType.CLICK, this.playEarshakeAnim, this);
          (_this$handshakeB = this.handshakeB) == null || _this$handshakeB.node.on(Button.EventType.CLICK, this.playHandshakeAnim, this);
          (_this$headshakeB = this.headshakeB) == null || _this$headshakeB.node.on(Button.EventType.CLICK, this.playHeadshakeAnim, this);
          (_this$stopB = this.stopB) == null || _this$stopB.node.on(Button.EventType.CLICK, this.stopAnimation, this); // 播放默认动画（若配置）

          if (this.skeletalAnim && this.defaultAnim) {
            this.playAnimation(this.defaultAnim, false);
          }
        }
        /**
         * 播放指定动画（支持循环控制）
         * @param animName 动画名称（需与 SkeletalAnimation 的 clips 中名称一致）
         * @param loop 是否循环播放
         */


        playAnimation(animName, loop) {
          var _this$skeletalAnim;

          if (loop === void 0) {
            loop = false;
          }

          if (!this.skeletalAnim) return; // 1. 获取动画剪辑（必须先在 SkeletalAnimation 的 clips 中添加该动画！）

          var clip = (_this$skeletalAnim = this.skeletalAnim) == null ? void 0 : _this$skeletalAnim.clips.find(clip => clip.name === animName);

          if (!clip) {
            console.error("\u52A8\u753B\u526A\u8F91 " + animName + " \u672A\u627E\u5230\uFF01\u8BF7\u68C0\u67E5 SkeletalAnimation \u7684 clips \u914D\u7F6E\u3002");
            return;
          } // 3. 播放动画


          this.skeletalAnim.play(animName);
        } // -------------------- 按钮回调方法 --------------------


        playEarshakeAnim() {
          this.playAnimation("earshake", false);
        }

        playHandshakeAnim() {
          this.playAnimation("handshake", false);
        }

        playHeadshakeAnim() {
          this.playAnimation("headshake", false);
        }

        stopAnimation() {
          if (!this.skeletalAnim) return; // 停止所有动画

          this.skeletalAnim.stop();
        } // -------------------- 内存泄漏防护 --------------------


        onDestroy() {
          var _this$earshakeB2, _this$handshakeB2, _this$headshakeB2, _this$stopB2;

          // 移除按钮事件监听
          (_this$earshakeB2 = this.earshakeB) == null || _this$earshakeB2.node.off(Button.EventType.CLICK, this.playEarshakeAnim, this);
          (_this$handshakeB2 = this.handshakeB) == null || _this$handshakeB2.node.off(Button.EventType.CLICK, this.playHandshakeAnim, this);
          (_this$headshakeB2 = this.headshakeB) == null || _this$headshakeB2.node.off(Button.EventType.CLICK, this.playHeadshakeAnim, this);
          (_this$stopB2 = this.stopB) == null || _this$stopB2.node.off(Button.EventType.CLICK, this.stopAnimation, this);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "defaultAnim", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "";
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "earshakeB", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "handshakeB", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "headshakeB", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "stopB", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=acb6bb55558128836f06a4d1ce9eed3d616a204d.js.map