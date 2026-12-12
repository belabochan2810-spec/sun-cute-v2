const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Bot dang hoat dong!'));
app.listen(PORT, '0.0.0.0', () => console.log(`Web listening on ${PORT}`));

const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const DISCORD_TOKEN = 'MTU4MTQwNjEzNTgzMzk4NTA2Ng.Gjmq1y.GrI4uiLyw-uwf1KwSed_Ue9aX1xYCo2Xv_0KJ8';
const VOICE_CHANNEL_ID = '1581205731242279072';

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

client.once('clientReady', async () => {
  console.log(`Online: ${client.user.tag}`);
  try {
    const channel = await client.channels.fetch(VOICE_CHANNEL_ID);
    if (channel && channel.isVoiceBased()) {
      joinVoiceChannel({
        channelId: channel.id,
        guildId: channel.guild.id,
        adapterCreator: channel.guild.voiceAdapterCreator,
        selfDeaf: true,
        selfMute: true
      });
      console.log(`Da vao room: ${channel.name}`);
    } else {
      console.log('Khong tim thay kenh thoai hop le');
    }
  } catch (err) {
    console.error('Loi vao room:', err);
  }
});

client.login(DISCORD_TOKEN);
