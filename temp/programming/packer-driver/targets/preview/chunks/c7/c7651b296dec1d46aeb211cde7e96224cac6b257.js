System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Label, EditBox, Button, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _crd, ccclass, property, deepseekchat;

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

      _cclegacy._RF.push({}, "103bdfIPO9Nd4oqN+Qthi5w", "deepseekchat", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Label', 'EditBox', 'Button']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("deepseekchat", deepseekchat = (_dec = ccclass('deepseekchat'), _dec2 = property({
        tooltip: 'Deepseek api��Կ'
      }), _dec3 = property({
        tooltip: 'apiUrl'
      }), _dec4 = property({
        type: Label,
        tooltip: '������ʾ�ش��Label���',
        visible: true,
        serializable: true
      }), _dec5 = property({
        type: Node,
        tooltip: '����Label�Ľڵ㣬���ڶ�̬����Label',
        visible: true,
        serializable: true
      }), _dec6 = property({
        type: EditBox,
        tooltip: '��������ı༭��'
      }), _dec7 = property({
        type: Button,
        tooltip: '��������İ�ť'
      }), _dec(_class = (_class2 = class deepseekchat extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "apiKey", _descriptor, this);

          _initializerDefineProperty(this, "apiUrl", _descriptor2, this);

          _initializerDefineProperty(this, "answerLabel", _descriptor3, this);

          _initializerDefineProperty(this, "responseNode", _descriptor4, this);

          _initializerDefineProperty(this, "questioninput", _descriptor5, this);

          _initializerDefineProperty(this, "sendButton", _descriptor6, this);
        }

        start() {
          // �󶨷��Ͱ�ť����¼�
          if (this.sendButton) {
            this.sendButton.node.on(Button.EventType.CLICK, this.onSendButtonClick, this);
          }
        }

        onSendButtonClick() {
          var _this = this;

          return _asyncToGenerator(function* () {
            _this.sendQuestion();
          })();
        }

        sendQuestion() {
          var _this2 = this;

          return _asyncToGenerator(function* () {
            //��������
            var question = _this2.questioninput.string.trim(); // ��������


            _this2.questioninput.string = '';

            try {
              var requestData = {
                model: "deepseek-r1:1.5b",
                messages: [{
                  role: "system",
                  content: "You are a helpful assistant."
                }, {
                  role: "user",
                  content: question
                }],
                stream: false
              };
              var response = yield fetch(_this2.apiUrl, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': 'Bearer ' + _this2.apiKey
                },
                body: JSON.stringify(requestData),
                mode: "cors"
              });

              if (!response.ok) {
                throw new Error("HTTP error! status: " + response.status);
              }

              var result = yield response.json();
              var answer = result.choices && result.choices.length > 0 ? result.choices[0].message.content : result.message.content;
              _this2.answerLabel.string = answer;
            } catch (error) {
              console.error("����ʧ��:", error);
              _this2.answerLabel.string = "\uFFFD\uFFFD\uFFFD\uFFFD\u02A7\uFFFD\uFFFD: " + error.message;
            }
          })();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "apiKey", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "88502fa1-59d3-4ad9-9150-4eb3a02d434f";
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "apiUrl", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "http://localhost:11434/api/chat";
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
//# sourceMappingURL=c7651b296dec1d46aeb211cde7e96224cac6b257.js.map