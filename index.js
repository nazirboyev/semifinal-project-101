// import TelegramBot from "node-telegram-bot-api";
const TelegramBot = require("node-telegram-bot-api");
const { config } = require("dotenv");
config();

const TOKEN = process.env.BOT_TOKEN;

const bot = new TelegramBot(TOKEN, { polling: true });

let usersData = [
  { chatId: 7720590409, firstName: "𝓪𝓶𝓪𝓷𝓰𝓪𝓵𝓭𝓲𝓮𝓿", admin: true },
  { chatId: 6480933576, firstName: "•𝓘𝓼𝓵𝓸𝓶𝓫𝓮𝓴•", admin: true },
  { chatId: 7382570505, firstName: "عبدشاريبوف", admin: true },
  { chatId: 2143181285, firstName: "Назирбоев", admin: true },
  { chatId: 7869204457, firstName: "Sunnatbek", admin: true },
  { chatId: 1904019441, firstName: "Bakhtiyarov", admin: true },
  { chatId: 6052548847, firstName: "Alisher🫀", admin: true },
  { chatId: 7174492240, firstName: "_jasurbekvnaa.__", admin: true },
  { chatId: 875072364, firstName: "Abbosbek", admin: true },
];

bot.on("message", (msg) => {
  // console.log(msg);
  const chatId = msg.chat.id;
  const text = msg.text;
  const firstName = msg.chat.first_name;

  //   bot.sendMessage(chatId, text);

  if (text == "/start" || text == "Asosiy menyuga qaytish") {
    bot.sendMessage(
      chatId,
      `
    👋 Assalomu alaykum, ${firstName}!

📚 11 son maktab 10-v sinfning rasmiy botiga xush kelibsiz!

Bu bot orqali siz:
• Fanlarimiz haqida batafsil ma’lumot olasiz  
• Sinfga onlayn ro‘yxatdan o‘tishingiz mumkin  
• Sinfga qanday qoshilish haqida malumot olasiz

Quyidagi menyudan kerakli bo‘limni tanlang 👇

    `,
      {
        reply_markup: {
          keyboard: [
            [{ text: "📚 Fanlar" }, { text: "✍️ Qo'shilish" }],
            [{ text: "ℹ️ Maktab haqida" }, { text: "💬 Fikr bildirish" }],
            [{ text: "❓ Yordam" }],
          ],
          resize_keyboard: true,
        },
      }
    );
  } else if (text == "📚 Fanlar") {
    bot.sendMessage(
      chatId,
      `🎓 Bizning maktabimizda quyidagi fanlar mavjud:

1️⃣ Ingliz tili  
2️⃣ Rus tili  
3️⃣ Matematika  
4️⃣ Informatika 
5️⃣ Uzbek tili

👇 Quyidagi fanlardan birini tanlang va batafsil ma’lumot oling:
      `,
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: "🇬🇧 Ingliz tili", callback_data: "course_english" }],
            [{ text: "🇷🇺 Rustili tili", callback_data: "course_russia" }],
            [{ text: "➕ matematika", callback_data: "course_math" }],
            [{ text: "🖥 Infarmatika", callback_data: "course_informatics" }],
            [{ text: "🇺🇿 Ona tili", callback_data: "course_uzbek" }],
          ],
        },
      }
    );
  } else if (text == "ℹ️ Maktab haqida") {
    bot.sendMessage(chatId, "📍 Bizning maktab joylashuvi:");
    bot.sendLocation(chatId, 41.4009198, 60.3409704);
  } else if (text == "✍️ Qo'shilish") {
    const userExists = usersData.some((user) => user.chatId === chatId);

    console.log("bormi: ", userExists);

    if (!userExists) {
      usersData = [
        ...usersData,
        {
          chatId: chatId,
          firstName: firstName,
          admin: false,
        },
      ];
    }

    usersData.forEach((user) => {
      if (user.admin) {
        bot.sendMessage(
          user.chatId,
          `Yangi xabar ✅\n\n--user: ${firstName}\n--chatId: ${chatId}\n\n*******`
        );
      }
    });

    bot.sendMessage(chatId, `Tabriklaymiz, siz bizning sinfga qo'shildingiz! ✅`);

    console.log(usersData);
  } else {
    bot.sendMessage(
      chatId,
      `
    ⚠️ Kechirasiz, men sizning xabaringizni tushunmadim.

Iltimos, quyidagi tugmani bosing 👇
/start

    `,
      {
        reply_markup: {
          keyboard: [[{ text: `Asosiy menyuga qaytish` }]],
          resize_keyboard: true,
        },
      },
    );
  }
});
bot.on("callback_query", (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  const names = {
    course_english: "Ingliz tili",
    course_russia: "Rus tili",
    course_math: "Matematika",
    course_informatics: "Informatika",
    course_uzbek: "Ona tili",
  };

  const info = {
    course_english: `
🇬🇧 *Ingliz tili*

📘 Grammatikaga asoslangan darslar  
🗣 Speaking – muloqot qilish  
🎧 Listening – eshitib tushunish  
✍️ Writing – yozish ko‘nikmalari

📅 *Dars vaqti:*  
— Seshanba, Chorshanba, –

👨‍🏫 *O‘qituvchi:*  
sultonposhsho Ustoz – 10 yillik tajriba

🎥 Video dars:  
https://youtu.be/z2aFIAcTOCw
    `,

    course_russia: `
🇷🇺 *Rus tili*

📚 O‘qish, yozish, nutq o‘stirish  
🔤 Grammatikani mustahkamlash  
🎭 Dialoglar orqali mashq

📅 *Dars vaqti:*  
— Payshanba, Juma – 

👩‍🏫 *O‘qituvchi:*  
Nasiba Azadvna– yuqori toifali ustoz

🎥 Video dars:  
https://youtu.be/QzDE3HXu2Js
    `,

    course_math: `
➕ *Matematika*

📘 Algebra – tenglamalar, funksiyalar  
📐 Geometriya – shakllar, masalalar  
🧠 Mantiqiy fikrlashni rivojlantirish

📅 *Dars vaqti:*  
— Dushanba, Seshanba, Chorshanba, Payshanba, Juma, Shanba–

👨‍🏫 *O‘qituvchi:*  
Odini bilimman – tajribasi nomalum

🎥 Video dars:  
https://youtu.be/XIOLqoPHCJ4
    `,

    course_informatics: `
🖥 *Informatika*

⌨️ Kompyuter savodxonligi  
💻 Word, Excel, PowerPoint  
👨‍💻 Dasturlash asoslari (Python)

📅 *Dars vaqti:*  
— Seshanba, Juma –

👨‍🏫 *O‘qituvchi:*  
Karimova Moxira– Sinf rahbarimiz

🎥 Video dars:  
https://youtu.be/kqtD5dpn9C8
    `,

    course_uzbek: `
🇺🇿 *Ona tili*

📖 Grammatikani chuqur o‘rganish  
✍️ Insho yozish qoidalari  
📝 Matn tahlili va nutq madaniyati

📅 *Dars vaqti:*  
— Chorshanba, Payshanba – 12:00

👩‍🏫 *O‘qituvchi:*  
Manzura opa – Tajribasi nomalum

🎥 Video dars:  
https://youtu.be/jwPHq5JxT8E
    `,
  };

  const images = {
    course_english: "https://i.ibb.co/9pQmZdp/english.jpg",
    course_russia: "https://i.ibb.co/94Qjqxp/russian.jpg",
    course_math: "https://i.ibb.co/g4Fm2ch/math.jpg",
    course_informatics: "https://i.ibb.co/YXpzLY3/it.jpg",
    course_uzbek: "https://i.ibb.co/4f9LtyX/uzbek.jpg",
  };

  if (names[data]) {
    bot.sendMessage(chatId, `📘 Siz *${names[data]}* fanini tanladingiz!`, {
      parse_mode: "Markdown",
    });

    bot.sendPhoto(chatId, images[data]);

    bot.sendMessage(chatId, info[data], {
      parse_mode: "Markdown",
      disable_web_page_preview: false,
    });
  }

  bot.answerCallbackQuery(query.id);
});


console.log("Bot ishga tushdi...");