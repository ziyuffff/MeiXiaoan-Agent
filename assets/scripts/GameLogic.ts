import { _decorator, Component, Button, Label, Node, AudioClip, AudioSource } from 'cc';
import { TTSService } from './TTSService';
const { ccclass, property } = _decorator;

@ccclass('GameLogic')
export class GameLogic extends Component {
    // 获取Base64的按钮
    @property(Button)
    fetchButton: Button = null;

    @property({
        type: AudioClip,
        tooltip: "拖入要播放的音频资源（支持wav/mp3等格式）"
    })
    audioClip: AudioClip = null;

    // 播放音频的按钮
    @property(Button)
    playButton: Button = null;

    // 显示文本的Label
    @property(Label)
    answerLabel: Label = null;

    // 播放按钮的节点（用于控制显示/隐藏）
    @property(Node)
    playButtonNode: Node = null;

    // 音频播放组件
    private audioSource: AudioSource = null;

    
    private ttsService: TTSService = null;
    private audioBase64: string = null; // 缓存获取到的Base64编码

    protected onLoad() {
        // 初始化TTS服务
        this.ttsService = this.getComponent(TTSService) || this.addComponent(TTSService);

        // 初始化音频播放组件
        this.audioSource = this.getComponent(AudioSource) || this.addComponent(AudioSource);
        this.audioSource.loop = false; // 不循环播放

        // 绑定按钮点击事件,dengdaiyp
        if (this.fetchButton) {
            this.fetchButton.node.on('click', this.playwaitAudio, this);
        } else {
            console.error("❌ 请在属性面板绑定播放按钮");
        }

        // 校验组件绑定
        if (!this.fetchButton) console.error("❌ 请绑定获取按钮（fetchButton）");
        if (!this.playButton) console.error("❌ 请绑定播放按钮（playButton）");
        if (!this.playButtonNode) console.error("❌ 请绑定播放按钮节点（playButtonNode）");
        if (!this.answerLabel) console.error("❌ 请绑定文本标签（answerLabel）");

        // 绑定按钮事件
        this.fetchButton.node.on('click', this.fetchAudioBase64, this);
        this.playButton.node.on('click', this.playAudio, this);

        // 事件监听
        TTSService.eventTarget.on('audioStarted', this.onAudioStarted, this);
        TTSService.eventTarget.on('audioEnded', this.onAudioEnded, this);
    }

    /** 点击按钮播放音频 */
    private playwaitAudio() {
        // 校验音频资源是否已挂载
        if (!this.audioClip) {
            console.error("❌ 请在属性面板挂载音频资源");
            return;
        }

        // 停止当前播放（避免叠加播放）
        if (this.audioSource.playing) {
            this.audioSource.stop();
        }

        // 播放音频
        this.audioSource.clip = this.audioClip;
        this.audioSource.play();
        console.log("▶️ 音频开始播放");
    }

    /**
     * 点击获取按钮：隐藏播放按钮 → 请求Base64 → 成功后显示播放按钮
     */
    private async fetchAudioBase64() {
        if (!this.answerLabel || !this.answerLabel.string.trim()) {
            console.warn("⚠️ 文本为空，请先输入内容");
            return;
        }

        try {
            // 1. 按下获取按钮时立即隐藏播放按钮（核心修改）
            this.playButtonNode.active = false;
            // 清空旧的Base64缓存
            this.audioBase64 = null;

            // 2. 禁用获取按钮，防止重复请求
            this.fetchButton.interactable = false;

            // 3. 处理文本
            const text = this.answerLabel.string.replace(/[\r\n\s]+/g, " ").trim();
            console.log("🔍 开始获取Base64编码...");

            // 4. 调用TTS服务获取Base64
            this.audioBase64 = await this.ttsService.requestVoiceClone(text, "大家好，我是梅小安");

            if (this.audioBase64) {
                console.log("✅ 成功获取Base64编码");
                // 5. 成功获取后才显示播放按钮
                this.playButtonNode.active = true;
            } else {
                console.error("❌ 获取Base64编码失败");
                // 失败时保持隐藏
                this.playButtonNode.active = false;
            }
        } catch (error) {
            console.error("❌ 获取Base64过程出错:", error);
            this.playButtonNode.active = false;
        } finally {
            // 恢复获取按钮状态
            this.fetchButton.interactable = true;
        }
    }

    /**
     * 点击播放按钮：使用缓存的Base64编码播放音频
     */
    private playAudio() {
        if (!this.audioBase64) {
            console.warn("⚠️ 没有可用的音频Base64编码");
            return;
        }

        this.playButton.interactable = false; // 禁用播放按钮
        this.ttsService.playAudioFromBase64(this.audioBase64);
    }

    // 音频开始播放回调
    private onAudioStarted() {
        console.log("🎵 音频开始播放");
    }

    // 音频播放结束回调
    private onAudioEnded() {
        console.log("🎵 音频播放结束");
        this.playButton.interactable = true; // 恢复播放按钮
    }

    // 清理事件监听
    protected onDestroy() {
        TTSService.eventTarget.off('audioStarted', this.onAudioStarted, this);
        TTSService.eventTarget.off('audioEnded', this.onAudioEnded, this);
    }
}
