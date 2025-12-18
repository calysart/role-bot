require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");


const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// 🔴 PREENCHA AQUI
const CHANNEL_ID = process.env.CHANNEL_ID;
const VERIFIED_ROLE_ID = process.env.VERIFIED_ROLE_ID;
const PING_ROLE_ID = process.env.PING_ROLE_ID;

client.login(process.env.TOKEN);


client.on("ready", () => {
  console.log(`🤖 Bot ligado como ${client.user.tag}`);
});

client.on("guildMemberUpdate", async (oldMember, newMember) => {
  const hadVerified = oldMember.roles.cache.has(VERIFIED_ROLE_ID);
  const hasVerified = newMember.roles.cache.has(VERIFIED_ROLE_ID);

  // só quando o cargo "Verificado" for ADICIONADO
  if (!hadVerified && hasVerified) {
    const channel = newMember.guild.channels.cache.get(CHANNEL_ID);
    if (!channel) return;

    channel.send(
      `<:e_ribbonheart:1449644237770457118>　　${newMember} foi verificado. deem boas vindas! <@&${PING_ROLE_ID}>`
    );
  }
});

client.login("MTQ1MTA1MDc0ODYyNzY0ODY5NA.GV0y6V.bj-2roJ9XEPRpH0Dn66SZgfxuPnZyjykon4R00");

