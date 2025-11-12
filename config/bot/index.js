const fs = require("fs");
const path = require("path");
const configPath = path.resolve(__dirname, "bot-config.json");

let DefaultBotConfig = {
    Token: process.env.DISCORD_BOT_TOKEN || "YOUR_DISCORD_BOT_TOKEN_HERE",
    Owner: "725744944328867941",
}

if (!fs.existsSync(configPath)) {
    fs.writeFileSync(configPath, JSON.stringify(DefaultBotConfig, null, 4));
} else {
    let existingConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    DefaultBotConfig = Object.assign(DefaultBotConfig, existingConfig);
}

module.exports = DefaultBotConfig;
