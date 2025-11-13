import TelegramBot from "node-telegram-bot-api";
const token = "7626351548:AAFXAjn9yC7vcObe3hYa5dc0CYf9UiyX1BA"
const bot = new TelegramBot(token, { polling: true })

bot.on("message", (msg) => {
    const userName = msg.chat.username
    const id = msg.chat.id
    const text = msg.text

    if (text == "/start") {
        bot.sendMessage(id, `Assalamu aleykum ${userName}`, {
            reply_markup: {
                keyboard: [
                    [{ text: "Kurslar 📚" }], [{ text: "Yordam ✅" }], [{ text: "Fikr ❓" }]
                ],
                resize_keyboard: true
            }
        })
    } else if (text == "Kurslar 📚") {
        bot.sendMessage(id, "Mana kurslar:", {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "Rus tili 🇷🇺", callback_data: "ru-course" }],
                    [{ text: "Ingliz tili 🇺🇸", callback_data: "en-course" }]
                ]
            }
        }

        )
    }

})