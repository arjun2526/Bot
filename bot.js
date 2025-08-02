const mineflayer = require('mineflayer');
const { pathfinder, Movements, goals: { GoalBlock } } = require('mineflayer-pathfinder');
const autoeat = require('mineflayer-auto-eat').plugin;

const BOT_USER = 'bot@69';
const BOT_PASS = 'bot@69';
const ALLOWED_TPA = 'ARJUN_2526';
const GOAL = { x: 100, y: 64, z: 100 }; // 🡐 replace with your coordinates

const bot = mineflayer.createBot({
  host: 'play.mcfleet.net',
  port: 25565,
  username: BOT_USER,
  auth: 'offline',
});

bot.loadPlugin(pathfinder);
bot.loadPlugin(autoeat);

bot.once('spawn', () => {
  const mcData = require('minecraft-data')(bot.version);
  const defaultMove = new Movements(bot, mcData);
  bot.autoEat.options.startAt = 14;
  bot.autoEat.enable();

  setTimeout(() => bot.chat(`/register ${BOT_PASS} ${BOT_PASS}`), 5000);
  setTimeout(() => bot.chat(`/login ${BOT_PASS}`), 9000);
  setTimeout(() => bot.chat('/join server survival 2'), 14000);
  setTimeout(() => bot.chat('/rtp'), 18000);

  // Move to AFK spot
  setTimeout(() => {
    bot.pathfinder.setMovements(defaultMove);
    bot.pathfinder.goto(new GoalBlock(GOAL.x, GOAL.y, GOAL.z));
  }, 25000);
});

// Only accept TPA from ARJUN_2526
bot.on('chat', (username, message) => {
  if (username === ALLOWED_TPA && message.includes('/tpa')) {
    bot.chat(`/tpaaccept ${ALLOWED_TPA}`);
  }
});

// Anti-AFK
setInterval(() => {
  if (bot.entity) {
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }
}, 60000);

// Reconnect support
bot.on('end', () => {
  console.log('Bot disconnected. Reconnecting...');
  setTimeout(() => process.exit(1), 5000);
});
bot.on('error', console.error);