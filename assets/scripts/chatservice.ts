
import { _decorator, Component, Node, Label, EditBox, Button } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ChatService')
export class ChatService extends Component {
    // 基础配置（与 Curl 中的 baseUrl 一致）
    @property({ tooltip: '服务基础地址（需包含 /chat 前缀，与 Curl 匹配）' })
    baseUrl: string = 'http://localhost:8080/chat';

    @property({ tooltip: 'Authorization 令牌（Curl 中的 Bearer 值）' })
    authToken: string = 'Bearer application-16c61ddb081f8dc915bd24ba4f7b2e75';

    @property({
        type: Label,
        tooltip: '用于显示回答的Label组件',
        visible: true,
        serializable: true
    })
    answerLabel: Label | null = null;

    @property({
        type: Node,
        tooltip: '包含Label的节点，用于动态创建Label',
        visible: true,
        serializable: true
    })
    responseNode: Node | null = null;

    @property({ type: EditBox, tooltip: '输入问题的编辑框' })
    questioninput: EditBox | null = null;

    @property({ type: Button, tooltip: '发送问题的按钮' })
    sendButton: Button | null = null;


    // 通用请求头（基础头信息，各方法按需扩展）
    private get baseHeaders() {
        return {
            'accept': '*/*',
            'Authorization': this.authToken.trim(), // 去除可能的空格
        };
    }


    /**
     * 1. 获取 profile_id（应用ID）
     * 对应 Curl 1: GET /chat/api/application/profile
     */
    private async getProfileId(): Promise<string | null> {
        const profileUrl = `${this.baseUrl}/api/application/profile`;
        console.log('请求 profile_id 的 URL:', profileUrl);

        try {
            const response = await fetch(profileUrl, {
                method: 'GET', // 与 Curl 一致（GET）
                headers: this.baseHeaders // 仅需 Authorization 和 accept
            });

            console.log('获取 profile_id 状态码:', response.status);
            const responseText = await response.text();
            console.log('获取 profile_id 响应内容:', responseText);

            if (response.ok) {
                const data = JSON.parse(responseText);
                // 从响应中提取 profile_id（根据实际返回格式调整，示例：data.id 或 data.data.id）
                const profileId = data.id || data.data?.id || null;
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
    private async getChatId(): Promise<string | null> {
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
                const data = JSON.parse(responseText);
                // 直接从 data.data 提取 chat_id（根据实际返回格式调整）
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
    private async sendChatMessage(chatId: string, message: string): Promise<string | null> {
        const chatUrl = `${this.baseUrl}/api/chat_message/${chatId}`; // 与 Curl 路径一致
        console.log('发送消息的 URL:', chatUrl);

        try {
            const response = await fetch(chatUrl, {
                method: 'POST', // 与 Curl 一致（POST）
                headers: {
                    ...this.baseHeaders, // 继承基础头
                    'Content-Type': 'application/json' // Curl 中的 Content-Type

                },
                body: JSON.stringify({
                    message: message, // 核心消息内容
                    stream: false, // 关闭流式返回（根据需求调整，Curl 中为 true，可改为参数）
                    re_chat: false // 不重新聊天（根据需求调整）
                    // 其他可选参数（如 image_list、document_list 等，按需添加）
                })
            });

            console.log('发送消息状态码:', response.status);
            const responseText = await response.text();
            console.log('发送消息响应内容:', responseText);

            if (response.ok) {
                const data = JSON.parse(responseText);
                // 从响应中提取回复内容（根据实际返回格式调整，示例：data.content 或 data.data.content）
                const reply = data.content || data.data?.content || '未获取到回复';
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
    public async chat(message: string): Promise<string | null> {
        // 1. （可选）获取 profile_id（若服务不强制关联应用，可注释此步骤）
        const profileId = await this.getProfileId();
        if (!profileId) {
            console.warn('获取 profile_id 失败，尝试继续...'); // 若服务不强制，可忽略
            // return '获取应用ID失败'; // 若服务强制需要，取消注释
        }

        // 2. 获取 chat_id
        const chatId = await this.getChatId();
        if (!chatId) {
            return '获取会话ID失败';
        }

        // 3. 发送消息
        return this.sendChatMessage(chatId, message);
    }


    // 测试：启动时发送一条消息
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
        })
    }
}