import { _decorator, Component, AudioClip, EventTarget } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('TTSService')
export class TTSService extends Component {
    public static eventTarget = new EventTarget();

    @property({ tooltip: "语音合成服务端请求地址" })
    requestUrl: string = "http://localhost:7860/run/predict"; // 

    @property({ type: AudioClip, tooltip: "参考音频资源（.wav格式）" })
    promptAudio: AudioClip = null;

    private audioInstance: HTMLAudioElement | null = null; // 缓存当前播放实例


    // --------------- 1. 核心流程：先获取Base64，再决定是否播放 ---------------
    async requestVoiceClone(text: string, promptText: string = "") {
        // 1. 校验参数
        if (!this.promptAudio) {
            console.error("❌ 请挂载参考音频（promptAudio）");
            return null;
        }
        if (!this.requestUrl) {
            console.error("❌ 请设置请求地址（requestUrl）");
            return null;
        }

        try {
            // 2. 参考音频转Base64
            const promptBase64 = await this.convertAudioToBase64(this.promptAudio);
            if (!promptBase64) return null;

            // 3. 发送请求到服务端
            const response = await this.sendRequestToServer(text, promptText, promptBase64);
            if (!response) return null;

            // 4. 从响应中提取Base64（拆分：仅获取，不播放）
            const audioBase64 = this.extractBase64FromResponse(response);
            if (!audioBase64) return null;

            // 5. 触发“数据就绪”事件（由外部决定何时播放）
            TTSService.eventTarget.emit('audioDataReady', audioBase64);
            return audioBase64; // 返回Base64供外部使用

        } catch (error) {
            console.error("❌ 语音克隆流程失败:", error);
            return null;
        }
    }


    // --------------- 2. 独立函数：发送请求到服务端 ---------------
    private async sendRequestToServer(text: string, promptText: string, promptBase64: string) {
        const requestData = {
            data: [text, promptText, { data: promptBase64, name: "prompt.wav" }, null],
            fn_index: 0,
            session_hash: Date.now().toString()
        };

        const response = await fetch(this.requestUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) throw new Error(`请求失败: ${response.status}`);
        return response.json(); // 返回服务端原始响应
    }


    // --------------- 3. 独立函数：从响应中提取Base64编码 ---------------
    private extractBase64FromResponse(response: any): string | null {
        try {
            // 从data[1]提取Base64（核心拆分：仅处理数据提取）
            const base64Data = response?.data?.[1];
            if (!base64Data) {
                console.error("❌ 未找到Base64音频数据", response);
                return null;
            }

            // 处理可能的data前缀（纯数据处理）
            return base64Data.startsWith("data:audio/")
                ? base64Data.split(",")[1] // 移除前缀
                : base64Data;

        } catch (error) {
            console.error("❌ 提取Base64失败:", error);
            return null;
        }
    }


    // --------------- 4. 独立函数：播放Base64音频 ---------------
    public playAudioFromBase64(base64: string) {
        // 停止当前播放（避免多音频同时播放）
        this.stopAudio();

        try {
            // 生成可播放的data URL
            const audioUrl = `data:audio/wav;base64,${base64}`;
            this.audioInstance = new Audio(audioUrl);

            // 播放并监听事件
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
    }


    // --------------- 5. 辅助函数：参考音频转Base64 ---------------
    private async convertAudioToBase64(clip: AudioClip): Promise<string | null> {
        try {
            const arrayBuffer = await new Promise<ArrayBuffer>((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                xhr.open("GET", clip.nativeUrl, true);
                xhr.responseType = "arraybuffer";
                xhr.onload = () => xhr.status === 200 ? resolve(xhr.response) : reject(xhr.statusText);
                xhr.onerror = () => reject("网络错误");
                xhr.send();
            });

            const base64Str = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
            return `data:audio/wav;base64,${base64Str}`;
        } catch (error) {
            console.error("❌ 音频转Base64失败:", error);
            return null;
        }
    }


    // --------------- 6. 辅助函数：停止播放 ---------------
    public stopAudio() {
        if (this.audioInstance) {
            this.audioInstance.pause();
            URL.revokeObjectURL(this.audioInstance.src); // 释放URL资源
            this.audioInstance = null;
            TTSService.eventTarget.emit('audioStopped');
        }
    }
}