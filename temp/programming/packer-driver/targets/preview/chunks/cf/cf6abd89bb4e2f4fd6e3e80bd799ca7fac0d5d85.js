System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Animation, Button, _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, ModelAnimationController;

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
      Animation = _cc.Animation;
      Button = _cc.Button;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "e2e01LEfHxMnowtiW9zTGeL", "ModelAnimationController", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Animation', 'Button']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("ModelAnimationController", ModelAnimationController = (_dec = ccclass('ModelAnimationController'), _dec2 = property(Animation), _dec3 = property(Node), _dec4 = property({
        type: Button,
        tooltip: '��������İ�ť'
      }), _dec(_class = (_class2 = class ModelAnimationController extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "modelAnimation", _descriptor, this);

          // ģ�͵�Animation���
          _initializerDefineProperty(this, "modelNode", _descriptor2, this);

          // ģ�ͽڵ�
          // �������Ƴ���������FBX�еĶ��������޸ģ�
          this.ANIM_IDLE = 'Idle';
          this.ANIM_RUN = 'Run';
          this.ANIM_JUMP = 'Jump';
          this.ANIM_ATTACK = 'Attack';

          _initializerDefineProperty(this, "sendButton", _descriptor3, this);
        }

        start() {
          if (this.sendButton) {
            this.ANIM_ATTACK;
          } else this.ANIM_IDLE;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "modelAnimation", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "modelNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "sendButton", [_dec4], {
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
//# sourceMappingURL=cf6abd89bb4e2f4fd6e3e80bd799ca7fac0d5d85.js.map