import { _decorator, Component, input, Input, EventTouch, Node } from 'cc';
const { ccclass } = _decorator;

@ccclass('TouchProbe')
export class TouchProbe extends Component {
    onEnable() { input.on(Input.EventType.TOUCH_START, this.onTouch, this); }
    onDisable() { input.off(Input.EventType.TOUCH_START, this.onTouch, this); }
    private onTouch(e: EventTouch) {
        const t = e.target as Node; // 命中的“最上层”节点
        // @ts-ignore
        console.warn('[TouchProbe] hit:', t?.pathToRoot?.() ?? t?.name);
    }
}
