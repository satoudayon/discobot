const http = require("http");
const { Client, GatewayIntentBits, Events } = require("discord.js");

const token = process.env.DISCORD_BOT_TOKEN;
const port = process.env.PORT || 8080;

if (!token) {
  console.error("DISCORD_BOT_TOKEN is not set.");
  process.exit(1);
}

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "hello") {
    await interaction.reply("こんにちは");
  }
});

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("ok");
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Discord bot is running.");
});

server.listen(port, () => {
  console.log(`Health server listening on port ${port}`);
});

client.login(token);
