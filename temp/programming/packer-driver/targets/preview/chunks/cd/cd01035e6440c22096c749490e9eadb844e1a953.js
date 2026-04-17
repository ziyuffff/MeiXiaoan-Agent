System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Label, EditBox, Button, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _crd, ccclass, property, ChatService;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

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
      Node = _cc.Node;
      Label = _cc.Label;
      EditBox = _cc.EditBox;
      Button = _cc.Button;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "fee4aKVvkJFR6r0XpMfrfrj", "chatservice", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Label', 'EditBox', 'Button']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("ChatService", ChatService = (_dec = ccclass('ChatService'), _dec2 = property({
        tooltip: '服务基础地址（需包含 /chat 前缀，与 Curl 匹配）'
      }), _dec3 = property({
        tooltip: 'Authorization 令牌（Curl 中的 Bearer 值）'
      }), _dec4 = property({
        type: Label,
        tooltip: '用于显示回答的Label组件',
        visible: true,
        serializable: true
      }), _dec5 = property({
        type: Node,
        tooltip: '包含Label的节点，用于动态创建Label',
        visible: true,
        serializable: true
      }), _dec6 = property({
        type: EditBox,
        tooltip: '输入问题的编辑框'
      }), _dec7 = property({
        type: Button,
        tooltip: '发送问题的按钮'
      }), _dec(_class = (_class2 = class ChatService extends Component {
        constructor() {
          super(...arguments);

          // 基础配置（与 Curl 中的 baseUrl 一致）
          _initializerDefineProperty(this, "baseUrl", _descriptor, this);

          _initializerDefineProperty(this, "authToken", _descriptor2, this);

          _initializerDefineProperty(this, "answerLabel", _descriptor3, this);

          _initializerDefineProperty(this, "responseNode", _descriptor4, this);

          _initializerDefineProperty(this, "questioninput", _descriptor5, this);

          _initializerDefineProperty(this, "sendButton", _descriptor6, this);
        }

        // 通用请求头（基础头信息，各方法按需扩展）
        get baseHeaders() {
          return {
            'accept': '*/*',
            'Authorization': this.authToken.trim() // 去除可能的空格

          };
        }
        /**
         * 1. 获取 profile_id（应用ID）
         * 对应 Curl 1: GET /chat/api/application/profile
         */


        getProfileId() {
          var _this = this;

          return _asyncToGenerator(function* () {
            var profileUrl = _this.baseUrl + "/api/application/profile";
            console.log('请求 profile_id 的 URL:', profileUrl);

            try {
              var response = yield fetch(profileUrl, {
                method: 'GET',
                // 与 Curl 一致（GET）
                headers: _this.baseHeaders // 仅需 Authorization 和 accept

              });
              console.log('获取 profile_id 状态码:', response.status);
              var responseText = yield response.text();
              console.log('获取 profile_id 响应内容:', responseText);

              if (response.ok) {
                var _data$data;

                var data = JSON.parse(responseText); // 从响应中提取 profile_id（根据实际返回格式调整，示例：data.id 或 data.data.id）

                var profileId = data.id || ((_data$data = data.data) == null ? void 0 : _data$data.id) || null;
                console.log('成功获取 profile_id:', profileId);
                return profileId;
              } else {
                console.error("\u83B7\u53D6 profile_id \u5931\u8D25\uFF0C\u72B6\u6001\u7801: " + response.status);
                return null;
              }
            } catch (error) {
              console.error('获取 profile_id 出错:', error);
              return null;
            }
          })();
        }
        /**
         * 2. 获取 chat_id（会话ID）
         * 对应 Curl 3: GET /chat/api/open
         */


        getChatId() {
          var _this2 = this;

          return _asyncToGenerator(function* () {
            var chatOpenUrl = _this2.baseUrl + "/api/open";
            console.log('请求 chat_id 的 URL:', chatOpenUrl);

            try {
              var response = yield fetch(chatOpenUrl, {
                method: 'GET',
                headers: _this2.baseHeaders
              });
              console.log('获取 chat_id 状态码:', response.status);
              var responseText = yield response.text();
              console.log('获取 chat_id 响应内容:', responseText);

              if (response.ok) {
                var data = JSON.parse(responseText); // 直接从 data.data 提取 chat_id（根据实际返回格式调整）

                var chatId = data.data || null;
                console.log('成功获取 chat_id:', chatId);
                return chatId;
              } else {
                console.error("\u83B7\u53D6 chat_id \u5931\u8D25\uFF0C\u72B6\u6001\u7801: " + response.status);
                return null;
              }
            } catch (error) {
              console.error('获取 chat_id 出错:', error);
              return null;
            }
          })();
        }
        /**
         * 3. 发送聊天消息
         * 对应 Curl 2: POST /chat/api/chat_message/{chat_id}
         */


        sendChatMessage(chatId, message) {
          var _this3 = this;

          return _asyncToGenerator(function* () {
            var chatUrl = _this3.baseUrl + "/api/chat_message/" + chatId; // 与 Curl 路径一致

            console.log('发送消息的 URL:', chatUrl);

            try {
              var response = yield fetch(chatUrl, {
                method: 'POST',
                // 与 Curl 一致（POST）
                headers: _extends({}, _this3.baseHeaders, {
                  // 继承基础头
                  'Content-Type': 'application/json' // Curl 中的 Content-Type

                }),
                body: JSON.stringify({
                  message: message,
                  // 核心消息内容
                  stream: false,
                  // 关闭流式返回（根据需求调整，Curl 中为 true，可改为参数）
                  re_chat: false // 不重新聊天（根据需求调整）
                  // 其他可选参数（如 image_list、document_list 等，按需添加）

                })
              });
              console.log('发送消息状态码:', response.status);
              var responseText = yield response.text();
              console.log('发送消息响应内容:', responseText);

              if (response.ok) {
                var _data$data2;

                var data = JSON.parse(responseText); // 从响应中提取回复内容（根据实际返回格式调整，示例：data.content 或 data.data.content）

                var reply = data.content || ((_data$data2 = data.data) == null ? void 0 : _data$data2.content) || '未获取到回复';
                return reply;
              } else {
                console.error("\u53D1\u9001\u6D88\u606F\u5931\u8D25\uFF0C\u72B6\u6001\u7801: " + response.status);
                return null;
              }
            } catch (error) {
              console.error('发送消息出错:', error);
              return null;
            }
          })();
        }
        /**
         * 完整聊天流程（对外暴露的调用入口）
         * 流程：获取 profile_id（可选，若接口不强制则跳过）→ 获取 chat_id → 发送消息
         */


        chat(message) {
          var _this4 = this;

          return _asyncToGenerator(function* () {
            // 1. （可选）获取 profile_id（若服务不强制关联应用，可注释此步骤）
            var profileId = yield _this4.getProfileId();

            if (!profileId) {
              console.warn('获取 profile_id 失败，尝试继续...'); // 若服务不强制，可忽略
              // return '获取应用ID失败'; // 若服务强制需要，取消注释
            } // 2. 获取 chat_id


            var chatId = yield _this4.getChatId();

            if (!chatId) {
              return '获取会话ID失败';
            } // 3. 发送消息


            return _this4.sendChatMessage(chatId, message);
          })();
        } // 测试：启动时发送一条消息


        start() {
          if (this.sendButton) {
            this.sendButton.node.on(Button.EventType.CLICK, this.onSendButtonClick, this);
          }
        }

        onSendButtonClick() {
          var _this5 = this;

          return _asyncToGenerator(function* () {
            var question = _this5.questioninput.string.trim();

            _this5.questioninput.string = '';

            _this5.chat(question).then(result => {
              _this5.answerLabel.string = result;
            });
          })();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "baseUrl", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'http://localhost:8080/chat';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "authToken", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Bearer application-16c61ddb081f8dc915bd24ba4f7b2e75';
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "answerLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "responseNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "questioninput", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "sendButton", [_dec7], {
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
//# sourceMappingURL=cd01035e6440c22096c749490e9eadb844e1a953.js.map