System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Button, Label, Node, AudioClip, AudioSource, TTSService, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _crd, ccclass, property, GameLogic;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfTTSService(extras) {
    _reporterNs.report("TTSService", "./TTSService", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Button = _cc.Button;
      Label = _cc.Label;
      Node = _cc.Node;
      AudioClip = _cc.AudioClip;
      AudioSource = _cc.AudioSource;
    }, function (_unresolved_2) {
      TTSService = _unresolved_2.TTSService;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "2e545g8alxLN4SVwMfnHjRQ", "GameLogic", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Button', 'Label', 'Node', 'AudioClip', 'AudioSource']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("GameLogic", GameLogic = (_dec = ccclass('GameLogic'), _dec2 = property(Button), _dec3 = property({
        type: AudioClip,
        tooltip: "拖入要播放的音频资源（支持wav/mp3等格式）"
      }), _dec4 = property(Button), _dec5 = property(Label), _dec6 = property(Node), _dec(_class = (_class2 = class GameLogic extends Component {
        constructor() {
          super(...arguments);

          // 获取Base64的按钮
          _initializerDefineProperty(this, "fetchButton", _descriptor, this);

          _initializerDefineProperty(this, "audioClip", _descriptor2, this);

          // 播放音频的按钮
          _initializerDefineProperty(this, "playButton", _descriptor3, this);

          // 显示文本的Label
          _initializerDefineProperty(this, "answerLabel", _descriptor4, this);

          // 播放按钮的节点（用于控制显示/隐藏）
          _initializerDefineProperty(this, "playButtonNode", _descriptor5, this);

          // 音频播放组件
          this.audioSource = null;
          this.ttsService = null;
          this.audioBase64 = null;
        }

        // 缓存获取到的Base64编码
        onLoad() {
          // 初始化TTS服务
          this.ttsService = this.getComponent(_crd && TTSService === void 0 ? (_reportPossibleCrUseOfTTSService({
            error: Error()
          }), TTSService) : TTSService) || this.addComponent(_crd && TTSService === void 0 ? (_reportPossibleCrUseOfTTSService({
            error: Error()
          }), TTSService) : TTSService); // 初始化音频播放组件

          this.audioSource = this.getComponent(AudioSource) || this.addComponent(AudioSource);
          this.audioSource.loop = false; // 不循环播放
          // 绑定按钮点击事件,dengdaiyp

          if (this.fetchButton) {
            this.fetchButton.node.on('click', this.playwaitAudio, this);
          } else {
            console.error("❌ 请在属性面板绑定播放按钮");
          } // 校验组件绑定


          if (!this.fetchButton) console.error("❌ 请绑定获取按钮（fetchButton）");
          if (!this.playButton) console.error("❌ 请绑定播放按钮（playButton）");
          if (!this.playButtonNode) console.error("❌ 请绑定播放按钮节点（playButtonNode）");
          if (!this.answerLabel) console.error("❌ 请绑定文本标签（answerLabel）"); // 绑定按钮事件

          this.fetchButton.node.on('click', this.fetchAudioBase64, this);
          this.playButton.node.on('click', this.playAudio, this); // 事件监听

          (_crd && TTSService === void 0 ? (_reportPossibleCrUseOfTTSService({
            error: Error()
          }), TTSService) : TTSService).eventTarget.on('audioStarted', this.onAudioStarted, this);
          (_crd && TTSService === void 0 ? (_reportPossibleCrUseOfTTSService({
            error: Error()
          }), TTSService) : TTSService).eventTarget.on('audioEnded', this.onAudioEnded, this);
        }
        /** 点击按钮播放音频 */


        playwaitAudio() {
          // 校验音频资源是否已挂载
          if (!this.audioClip) {
            console.error("❌ 请在属性面板挂载音频资源");
            return;
          } // 停止当前播放（避免叠加播放）


          if (this.audioSource.playing) {
            this.audioSource.stop();
          } // 播放音频


          this.audioSource.clip = this.audioClip;
          this.audioSource.play();
          console.log("▶️ 音频开始播放");
        }
        /**
         * 点击获取按钮：隐藏播放按钮 → 请求Base64 → 成功后显示播放按钮
         */


        fetchAudioBase64() {
          var _this = this;

          return _asyncToGenerator(function* () {
            if (!_this.answerLabel || !_this.answerLabel.string.trim()) {
              console.warn("⚠️ 文本为空，请先输入内容");
              return;
            }

            try {
              // 1. 按下获取按钮时立即隐藏播放按钮（核心修改）
              _this.playButtonNode.active = false; // 清空旧的Base64缓存

              _this.audioBase64 = null; // 2. 禁用获取按钮，防止重复请求

              _this.fetchButton.interactable = false; // 3. 处理文本

              var text = _this.answerLabel.string.replace(/[\r\n\s]+/g, " ").trim();

              console.log("🔍 开始获取Base64编码..."); // 4. 调用TTS服务获取Base64

              _this.audioBase64 = yield _this.ttsService.requestVoiceClone(text, "大家好，我是梅小安");

              if (_this.audioBase64) {
                console.log("✅ 成功获取Base64编码"); // 5. 成功获取后才显示播放按钮

                _this.playButtonNode.active = true;
              } else {
                console.error("❌ 获取Base64编码失败"); // 失败时保持隐藏

                _this.playButtonNode.active = false;
              }
            } catch (error) {
              console.error("❌ 获取Base64过程出错:", error);
              _this.playButtonNode.active = false;
            } finally {
              // 恢复获取按钮状态
              _this.fetchButton.interactable = true;
            }
          })();
        }
        /**
         * 点击播放按钮：使用缓存的Base64编码播放音频
         */


        playAudio() {
          if (!this.audioBase64) {
            console.warn("⚠️ 没有可用的音频Base64编码");
            return;
          }

          this.playButton.interactable = false; // 禁用播放按钮

          this.ttsService.playAudioFromBase64(this.audioBase64);
        } // 音频开始播放回调


        onAudioStarted() {
          console.log("🎵 音频开始播放");
        } // 音频播放结束回调


        onAudioEnded() {
          console.log("🎵 音频播放结束");
          this.playButton.interactable = true; // 恢复播放按钮
        } // 清理事件监听


        onDestroy() {
          (_crd && TTSService === void 0 ? (_reportPossibleCrUseOfTTSService({
            error: Error()
          }), TTSService) : TTSService).eventTarget.off('audioStarted', this.onAudioStarted, this);
          (_crd && TTSService === void 0 ? (_reportPossibleCrUseOfTTSService({
            error: Error()
          }), TTSService) : TTSService).eventTarget.off('audioEnded', this.onAudioEnded, this);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "fetchButton", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "audioClip", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "playButton", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "answerLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "playButtonNode", [_dec6], {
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
//# sourceMappingURL=35f1e336657bbfd1cafcea3c52f419f2be0b6eea.js.map