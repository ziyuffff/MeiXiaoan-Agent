System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, AudioClip, EventTarget, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _class3, _crd, ccclass, property, TTSService;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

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
      AudioClip = _cc.AudioClip;
      EventTarget = _cc.EventTarget;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b13e8I1SNJN64PEZFel/cu1", "TTSService", undefined);

      __checkObsolete__(['_decorator', 'Component', 'AudioClip', 'EventTarget']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("TTSService", TTSService = (_dec = ccclass('TTSService'), _dec2 = property({
        tooltip: "语音合成服务端请求地址"
      }), _dec3 = property({
        type: AudioClip,
        tooltip: "参考音频资源（.wav格式）"
      }), _dec(_class = (_class2 = (_class3 = class TTSService extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "requestUrl", _descriptor, this);

          // 
          _initializerDefineProperty(this, "promptAudio", _descriptor2, this);

          this.audioInstance = null;
        }

        // 缓存当前播放实例
        // --------------- 1. 核心流程：先获取Base64，再决定是否播放 ---------------
        requestVoiceClone(text, promptText) {
          var _this = this;

          return _asyncToGenerator(function* () {
            if (promptText === void 0) {
              promptText = "";
            }

            // 1. 校验参数
            if (!_this.promptAudio) {
              console.error("❌ 请挂载参考音频（promptAudio）");
              return null;
            }

            if (!_this.requestUrl) {
              console.error("❌ 请设置请求地址（requestUrl）");
              return null;
            }

            try {
              // 2. 参考音频转Base64
              var promptBase64 = yield _this.convertAudioToBase64(_this.promptAudio);
              if (!promptBase64) return null; // 3. 发送请求到服务端

              var response = yield _this.sendRequestToServer(text, promptText, promptBase64);
              if (!response) return null; // 4. 从响应中提取Base64（拆分：仅获取，不播放）

              var audioBase64 = _this.extractBase64FromResponse(response);

              if (!audioBase64) return null; // 5. 触发“数据就绪”事件（由外部决定何时播放）

              TTSService.eventTarget.emit('audioDataReady', audioBase64);
              return audioBase64; // 返回Base64供外部使用
            } catch (error) {
              console.error("❌ 语音克隆流程失败:", error);
              return null;
            }
          })();
        } // --------------- 2. 独立函数：发送请求到服务端 ---------------


        sendRequestToServer(text, promptText, promptBase64) {
          var _this2 = this;

          return _asyncToGenerator(function* () {
            var requestData = {
              data: [text, promptText, {
                data: promptBase64,
                name: "prompt.wav"
              }, null],
              fn_index: 0,
              session_hash: Date.now().toString()
            };
            var response = yield fetch(_this2.requestUrl, {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(requestData)
            });
            if (!response.ok) throw new Error("\u8BF7\u6C42\u5931\u8D25: " + response.status);
            return response.json(); // 返回服务端原始响应
          })();
        } // --------------- 3. 独立函数：从响应中提取Base64编码 ---------------


        extractBase64FromResponse(response) {
          try {
            var _response$data;

            // 从data[1]提取Base64（核心拆分：仅处理数据提取）
            var base64Data = response == null || (_response$data = response.data) == null ? void 0 : _response$data[1];

            if (!base64Data) {
              console.error("❌ 未找到Base64音频数据", response);
              return null;
            } // 处理可能的data前缀（纯数据处理）


            return base64Data.startsWith("data:audio/") ? base64Data.split(",")[1] // 移除前缀
            : base64Data;
          } catch (error) {
            console.error("❌ 提取Base64失败:", error);
            return null;
          }
        } // --------------- 4. 独立函数：播放Base64音频 ---------------


        playAudioFromBase64(base64) {
          // 停止当前播放（避免多音频同时播放）
          this.stopAudio();

          try {
            // 生成可播放的data URL
            var audioUrl = "data:audio/wav;base64," + base64;
            this.audioInstance = new Audio(audioUrl); // 播放并监听事件

            this.audioInstance.play().catch(err => {
              console.error("❌ 音频播放失败:", err);
            });

            this.audioInstance.onended = () => {
              console.log("✅ 播放完成");
              TTSService.eventTarget.emit('audioEnded');
              this.audioInstance = null; // 释放实例
            };

            TTSService.eventTarget.emit('audioStarted');
          } catch (error) {
            console.error("❌ 播放音频失败:", error);
          }
        } // --------------- 5. 辅助函数：参考音频转Base64 ---------------


        convertAudioToBase64(clip) {
          return _asyncToGenerator(function* () {
            try {
              var arrayBuffer = yield new Promise((resolve, reject) => {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", clip.nativeUrl, true);
                xhr.responseType = "arraybuffer";

                xhr.onload = () => xhr.status === 200 ? resolve(xhr.response) : reject(xhr.statusText);

                xhr.onerror = () => reject("网络错误");

                xhr.send();
              });
              var base64Str = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
              return "data:audio/wav;base64," + base64Str;
            } catch (error) {
              console.error("❌ 音频转Base64失败:", error);
              return null;
            }
          })();
        } // --------------- 6. 辅助函数：停止播放 ---------------


        stopAudio() {
          if (this.audioInstance) {
            this.audioInstance.pause();
            URL.revokeObjectURL(this.audioInstance.src); // 释放URL资源

            this.audioInstance = null;
            TTSService.eventTarget.emit('audioStopped');
          }
        }

      }, _class3.eventTarget = new EventTarget(), _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "requestUrl", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "http://localhost:7860/run/predict";
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "promptAudio", [_dec3], {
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
//# sourceMappingURL=55673ef119232ecba86b4046c6dcd5a36eed748f.js.map