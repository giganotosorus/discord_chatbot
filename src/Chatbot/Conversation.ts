import { MessageInputEntry, Role, MessageOutputEntry } from "@mistralai/mistralai/models/components";

class Conversation {
    private readonly conversations: Set<MessageInputEntry | MessageOutputEntry> = new Set();

    public totalTokens = 0;
    private readonly maxTokens = 1000;

    constructor() { }

    public get(): MessageInputEntry[] & MessageOutputEntry[] {
        const convs: MessageInputEntry[] & MessageOutputEntry[] = [];
        for (const conversation of this.conversations) {
            const role = conversation.role ?? Role.User;
            const content = conversation.content as string;
            const conv = { role, content };

            convs.push(conv);
        }
        return convs;
    }

    public append(input: MessageInputEntry) {
        this.conversations.add(input);
        if (this.totalTokens > this.maxTokens) {
            this.deleteFirstConv();
        }
    }

    public deleteFirstConv() {
        const conv = [...this.conversations].shift();
        if (!conv) return;

        this.conversations.delete(conv);
    }
}

export default Conversation;