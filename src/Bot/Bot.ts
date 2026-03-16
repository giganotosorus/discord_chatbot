import Discord, { Message, OmitPartialGroupDMChannel, Partials } from "discord.js"
import { GatewayIntentBits } from 'discord.js';
import ChatBot from "../Chatbot/Chatbot";
import env from "../Utils/env";


class Bot {

    private readonly agent = new ChatBot();
    private readonly client = new Discord.Client({
        intents: [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.MessageContent,
            GatewayIntentBits.DirectMessages
        ],
        partials: [
            Partials.Channel,
        ]
    });

    constructor() {
        this.client.on("messageCreate", this.handleMessages.bind(this));
        this.client.login(env.DISCORD_BOT_TOKEN);
        this.client.once("clientReady", () => console.log(`Logged as ${this.client.user?.tag}`));
    }

    private async handleMessages(message: OmitPartialGroupDMChannel<Message>): Promise<void> {
        if (message.author.bot) return;

        const content = message.content;
        const botName = this.client.user?.username.toLowerCase();
        if (!botName || !content.toLowerCase().includes(botName)) return;
        const currentChannel = message.channel;
        if (!currentChannel.isSendable()) return;


        const user = message.author;
        const guildId = message.guildId;
        const channelId = message.channelId;

        const context = `${user.globalName ?? user.displayName}: `;
        const response = await this.agent.sendConv(guildId ?? channelId, context + content);
        currentChannel.send(response);
    }
}

export default Bot;