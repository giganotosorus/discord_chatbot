import dotenv from "dotenv";
dotenv.config({ quiet: true });


export interface EnvVariables {
    readonly ENVIRONMENT: string;
    readonly MISTRAL_API_KEY: string;
    readonly MISTRAL_AGENT_ID: string;
    readonly DISCORD_BOT_TOKEN: string;
}

export enum Env {
    DEV = "dev",
    PROD = "prod",
}

type Arguments = [
    string,
    string,
    Env,
];

process.argv as Arguments;

const ENVIRONMENT = (process.argv[3] ?? process.env.ENVIRONMENT ?? Env.DEV) as Env;
const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;
const MISTRAL_AGENT_ID = process.env.MISTRAL_AGENT_ID;


if (!DISCORD_BOT_TOKEN || !MISTRAL_API_KEY || !MISTRAL_AGENT_ID) {
    throw new Error("Missing environment variables");
}

const env: EnvVariables = {
    ENVIRONMENT,
    MISTRAL_API_KEY,
    MISTRAL_AGENT_ID,
    DISCORD_BOT_TOKEN,
};

export default env;