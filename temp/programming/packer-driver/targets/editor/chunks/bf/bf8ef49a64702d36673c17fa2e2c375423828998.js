System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, input, Input, _dec, _class, _crd, ccclass, TouchProbe;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      input = _cc.input;
      Input = _cc.Input;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b4e4cJguthFF7z9Dly0KW8j", "NewComponent", undefined);

      __checkObsolete__(['_decorator', 'Component', 'input', 'Input', 'EventTouch', 'Node']);

      ({
        ccclass
      } = _decorator);

      _export("TouchProbe", TouchProbe = (_dec = ccclass('TouchProbe'), _dec(_class = class TouchProbe extends Component {
        onEnable() {
          input.on(Input.EventType.TOUCH_START, this.onTouch, this);
        }

        onDisable() {
          input.off(Input.EventType.TOUCH_START, this.onTouch, this);
        }

        onTouch(e) {
          var _t$pathToRoot;

          const t = e.target; // ���еġ����ϲ㡱�ڵ�
          // @ts-ignore

          console.warn('[TouchProbe] hit:', (_t$pathToRoot = t == null || t.pathToRoot == null ? void 0 : t.pathToRoot()) != null ? _t$pathToRoot : t == null ? void 0 : t.name);
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=bf8ef49a64702d36673c17fa2e2c375423828998.js.map