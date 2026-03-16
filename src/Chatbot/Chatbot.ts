import { ConversationResponse, MessageOutputEntry, Role } from '@mistralai/mistralai/models/components';
import { Mistral } from '@mistralai/mistralai';
import Conversation from './Conversation';
import env from '../Utils/env';

class ChatBot {

    private readonly apiKey: string = env.MISTRAL_API_KEY;
    private readonly agentId: string = env.MISTRAL_AGENT_ID;
    private readonly client: Mistral = new Mistral({ apiKey: this.apiKey });
    private readonly conversations: Map<string, Conversation> = new Map();

    constructor() { }

    private getConversation(conversation: string): Conversation {
        return this.conversations.get(conversation) ?? this.createConv(conversation);
    }

    public createConv(conversation: string): Conversation {
        const conv = new Conversation();
        this.conversations.set(conversation, conv);
        return conv;
    }

    public deleteConv(conversation: string) {
        this.conversations.delete(conversation);
    }

    public async sendConv(conversation: string, message: string): Promise<string> {
        const conv = this.getConversation(conversation);
        conv.append({ role: Role.User, content: message });

        const chatResponse: ConversationResponse = await this.client.beta.conversations.start({
            agentId: this.agentId,
            inputs: [...conv.get()]
        });

        const response = (chatResponse.outputs as Array<MessageOutputEntry>)[0].content as string;
        conv.append({ role: Role.Assistant, content: response });

        conv.totalTokens = chatResponse.usage.totalTokens ?? 0;

        return response;
    }
}

export default ChatBot;