import TelegramBot from "node-telegram-bot-api";

const token = "7626351548:AAFXAjn9yC7vcObe3hYa5dc0CYf9UiyX1BA";
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  const options = {
    reply_markup: {
      keyboard: [
        ["📚 Kurslar", "ℹ️ Markaz haqida"],
        ["📞 Bog‘lanish", "📍 Manzilimiz"]
      ],
      resize_keyboard: true,
    },
  };
s
  bot.sendMessage(
    chatId,
    "👋 Assalomu alaykum! 'EduCenter' o‘quv markaz botiga xush kelibsiz!\n\nQuyidagi bo‘limlardan birini tanlang 👇",
    options
  );
});
bot.onText(/📚 Kurslar/, (msg) => {
  const chatId = msg.chat.id;
  const text = `📘 Bizda mavjud kurslar:\n
1️⃣ Ingliz tili (IELTS / General)
2️⃣ Rus tili
3️⃣ Matematika
4️⃣ Dasturlash (Frontend / Backend)\n
✍️ Kursga yozilish uchun: /register buyrug‘ini bosing.`;
  bot.sendMessage(chatId, text);
});
bot.onText(/📍 Manzilimiz/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "🏢 Bizning o‘quv markaz manzili:");
  bot.sendLocation(chatId, 41.311081, 69.240562);
});

bot.on("message", (msg) => {
  const knownCommands = ["/start", "📚 Kurslar", "ℹ️ Markaz haqida", "📞 Bog‘lanish", "📍 Manzilimiz"];
  if (!knownCommands.includes(msg.text)) {
    bot.sendMessage(
      msg.chat.id,
      "⚠️ Kechirasiz, bu xabarni tushunmadim.\nIltimos, /start buyrug‘ini bosing 👇"
    );
  }
});
