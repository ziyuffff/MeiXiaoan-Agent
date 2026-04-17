System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Label, EditBox, Button, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _crd, ccclass, property, ChatService;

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
        constructor(...args) {
          super(...args);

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


        async getProfileId() {
          const profileUrl = `${this.baseUrl}/api/application/profile`;
          console.log('请求 profile_id 的 URL:', profileUrl);

          try {
            const response = await fetch(profileUrl, {
              method: 'GET',
              // 与 Curl 一致（GET）
              headers: this.baseHeaders // 仅需 Authorization 和 accept

            });
            console.log('获取 profile_id 状态码:', response.status);
            const responseText = await response.text();
            console.log('获取 profile_id 响应内容:', responseText);

            if (response.ok) {
              var _data$data;

              const data = JSON.parse(responseText); // 从响应中提取 profile_id（根据实际返回格式调整，示例：data.id 或 data.data.id）

              const profileId = data.id || ((_data$data = data.data) == null ? void 0 : _data$data.id) || null;
              console.log('成功获取 profile_id:', profileId);
              return profileId;
            } else {
              console.error(`获取 profile_id 失败，状态码: ${response.status}`);
              return null;
            }
          } catch (error) {
            console.error('获取 profile_id 出错:', error);
            return null;
          }
        }
        /**
         * 2. 获取 chat_id（会话ID）
         * 对应 Curl 3: GET /chat/api/open
         */


        async getChatId() {
          const chatOpenUrl = `${this.baseUrl}/api/open`;
          console.log('请求 chat_id 的 URL:', chatOpenUrl);

          try {
            const response = await fetch(chatOpenUrl, {
              method: 'GET',
              headers: this.baseHeaders
            });
            console.log('获取 chat_id 状态码:', response.status);
            const responseText = await response.text();
            console.log('获取 chat_id 响应内容:', responseText);

            if (response.ok) {
              const data = JSON.parse(responseText); // 直接从 data.data 提取 chat_id（根据实际返回格式调整）

              const chatId = data.data || null;
              console.log('成功获取 chat_id:', chatId);
              return chatId;
            } else {
              console.error(`获取 chat_id 失败，状态码: ${response.status}`);
              return null;
            }
          } catch (error) {
            console.error('获取 chat_id 出错:', error);
            return null;
          }
        }
        /**
         * 3. 发送聊天消息
         * 对应 Curl 2: POST /chat/api/chat_message/{chat_id}
         */


        async sendChatMessage(chatId, message) {
          const chatUrl = `${this.baseUrl}/api/chat_message/${chatId}`; // 与 Curl 路径一致

          console.log('发送消息的 URL:', chatUrl);

          try {
            const response = await fetch(chatUrl, {
              method: 'POST',
              // 与 Curl 一致（POST）
              headers: { ...this.baseHeaders,
                // 继承基础头
                'Content-Type': 'application/json' // Curl 中的 Content-Type

              },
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
            const responseText = await response.text();
            console.log('发送消息响应内容:', responseText);

            if (response.ok) {
              var _data$data2;

              const data = JSON.parse(responseText); // 从响应中提取回复内容（根据实际返回格式调整，示例：data.content 或 data.data.content）

              const reply = data.content || ((_data$data2 = data.data) == null ? void 0 : _data$data2.content) || '未获取到回复';
              return reply;
            } else {
              console.error(`发送消息失败，状态码: ${response.status}`);
              return null;
            }
          } catch (error) {
            console.error('发送消息出错:', error);
            return null;
          }
        }
        /**
         * 完整聊天流程（对外暴露的调用入口）
         * 流程：获取 profile_id（可选，若接口不强制则跳过）→ 获取 chat_id → 发送消息
         */


        async chat(message) {
          // 1. （可选）获取 profile_id（若服务不强制关联应用，可注释此步骤）
          const profileId = await this.getProfileId();

          if (!profileId) {
            console.warn('获取 profile_id 失败，尝试继续...'); // 若服务不强制，可忽略
            // return '获取应用ID失败'; // 若服务强制需要，取消注释
          } // 2. 获取 chat_id


          const chatId = await this.getChatId();

          if (!chatId) {
            return '获取会话ID失败';
          } // 3. 发送消息


          return this.sendChatMessage(chatId, message);
        } // 测试：启动时发送一条消息


        start() {
          if (this.sendButton) {
            this.sendButton.node.on(Button.EventType.CLICK, this.onSendButtonClick, this);
          }
        }

        async onSendButtonClick() {
          const question = this.questioninput.string.trim();
          this.questioninput.string = '';
          this.chat(question).then(result => {
            this.answerLabel.string = result;
          });
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "baseUrl", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 'http://localhost:8080/chat';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "authToken", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 'Bearer application-16c61ddb081f8dc915bd24ba4f7b2e75';
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "answerLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "responseNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "questioninput", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "sendButton", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=cd01035e6440c22096c749490e9eadb844e1a953.js.map