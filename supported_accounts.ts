export interface Account {
    apiKey: string;
    name: string;
    modelName: string;
}
export const SUPPORTED_ACCOUNTS: Account[] = [{
    apiKey: process.env['API_KEY_CLAUDE'] ?? '',
    name : "Claude",
    modelName: "anthropic/claude-3.5-sonnet"
},{
     apiKey: process.env['API_KEY_CLAUDE'] ?? '',
    name : "DeepSeek",
    modelName: "deepseek/deepseek-chat-v3-0324"

}, {
     apiKey: process.env['API_KEY_CLAUDE'] ?? '',
    name : "Qwwen",
    modelName: "qwen/qwen3-235b-a22b-2507"
}]
