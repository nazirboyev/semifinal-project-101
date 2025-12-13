import TelegramBot from "node-telegram-bot-api";
import { config } from "dotenv";
import mongoose from "mongoose";
import User from './models/User.js';
config();

const TOKEN = process.env.BOT_TOKEN;
const bot = new TelegramBot(TOKEN, { polling: true });

let usersData = [
  { chatId: 2143181285, firstName: "Назирбоев", admin: true },
];
mongoose
  .connect(process.env.MONGO_URI)
  .then( () => { console.log(`Db is connected successfully...`);
  })
  .then( () => { console.log(`Congratulations!`);
  })
  .catch( () => {
  console.log(`Error: db is not connected..!!`);
  });

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  const firstName = msg.chat.first_name;

  // Admin javob yozish rejimi
  const adminUser = usersData.find(u => u.chatId === chatId && u.admin && u.replyingTo);
  if (adminUser && text) {
    const replyToChatId = adminUser.replyingTo;
    bot.sendMessage(replyToChatId, `💬 Admin javobi:\n${text}`);
    bot.sendMessage(chatId, "✔️ Javob yuborildi!");
    usersData = usersData.map(u => u.chatId === chatId ? { ...u, replyingTo: null } : u);
    return;
  }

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
            [{ text: "🇷🇺 Rus tili", callback_data: "course_russia" }],
            [{ text: "➕ Matematika", callback_data: "course_math" }],
            [{ text: "🖥 Informatika", callback_data: "course_informatics" }],
            [{ text: "🇺🇿 Ona tili", callback_data: "course_uzbek" }],
          ],
        },
      }
    );
  } else if (text == "ℹ️ Maktab haqida") {
    bot.sendMessage(chatId, "📍 Bizning maktab joylashuvi:");
    bot.sendLocation(chatId, 41.4009198, 60.3409704);

    bot.sendPhoto(chatId, "https://i.ibb.co/7N9FVP2/school.jpg");

    bot.sendMessage(
      chatId,
      `
🏫 *11-son umumta'lim maktabi*

📚 1000+ dan ortiq o‘quvchilar
👨‍🏫 60+ malakali o‘qituvchilar
🏆 Viloyat olimpiada g‘oliblari yetishtiruvchi maktab
💻 Zamonaviy texnologiyalarga moslashtirilgan sinfxonalar

📅 *Ish vaqti:*  
Dushanba – Shanba  
08:00 – 18:00

👨‍💼 *Direktor:*  
Hushnud Salayev — 20 yillik tajriba

🎥 *Maktab haqida video:*  
https://www.instagram.com/reel/C7WbW7ZIh1K/?utm_source=ig_web_copy_link&igsh=NTc4MTIwNjQ2YQ==

☎️ *Aloqa:*  
+998 88 857 18 14

📌 Qo‘shimcha ma’lumot kerak bo‘lsa, bemalol yozing!
      `,
      { parse_mode: "Markdown", disable_web_page_preview: false }
    );
  } else if (text == "✍️ Qo'shilish") {
    const userExists = usersData.some(u => u.chatId === chatId);
    if (!userExists) {
      usersData.push({ chatId, firstName, admin: false });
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
  }  else if (text == "💬 Fikr bildirish") {
    bot.sendMessage(chatId, "✍️ Iltimos, fikringizni yozib yuboring. Uni adminga yuboraman!");
    const userExists = usersData.some(u => u.chatId === chatId);
    if (!userExists) {
      usersData.push({ chatId, firstName, admin: false, writingFeedback: true });
    } else {
      usersData = usersData.map(u =>
        u.chatId === chatId ? { ...u, writingFeedback: true } : u
      );
    }
  }  else if (text == "❓ Yordam") {
  bot.sendMessage(
    chatId,
    `
📌 Agar sizga yordam kerak bo'lsa, quyidagi bo'limlardan foydalaning:

• 📚 Fanlar – fanlar haqida ma'lumot olish  
• ✍️ Qo'shilish – sinfga ro'yxatdan o'tish  
• ℹ️ Maktab haqida – maktab va o'qituvchilar haqida ma'lumot  
• 💬 Fikr bildirish – fikr yoki savollaringizni yuborish  

Agar boshqa savolingiz bo'lsa, bemalol yozing, biz javob beramiz! ✅
    `,
    {
      reply_markup: {
        keyboard: [[{ text: "Asosiy menyuga qaytish" }]],
        resize_keyboard: true,
      },
    }
  );
 
  } else if (text == "/users") {
    async function onUsers(chatId) {
  console.log(`onUsers...`);

  const userSoni = await User.countDocuments();

  bot.sendMessage(chatId, `Foydalanuvchilar soni: ${userSoni}`);
}

  }else {
  const currentUser = usersData.find(u => u.chatId === chatId);

  if (currentUser && currentUser.writingFeedback) {
    usersData.forEach((user) => {
      if (user.admin) {
        bot.sendMessage(
          user.chatId,
          `📩 *Yangi fikr!* \n\n👤 Yuboruvchi: ${firstName}\n🆔 chatId: ${chatId}\n\n💬 Fikr:\n${text}`,
          {
            parse_mode: "Markdown",
            reply_markup: {
              inline_keyboard: [
                [{ text: "Javob berish", callback_data: `reply_${chatId}` }]
              ]
            }
          }
        );
      }
    });

    bot.sendMessage(chatId, "✔️ Rahmat! Fikringiz adminga yuborildi.");

    usersData = usersData.map(u =>
      u.chatId === chatId ? { ...u, writingFeedback: false } : u
    );
  } else {
    bot.sendMessage(
      chatId,
      `⚠️ Kechirasiz, men sizning xabaringizni tushunmadim.\nIltimos, /start tugmasini bosing`,
      {
        reply_markup: { keyboard: [[{ text: "Asosiy menyuga qaytish" }]], resize_keyboard: true },
      }
    );
  }
  }
  })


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
— Seshanba, Chorshanba

👨‍🏫 *O‘qituvchi:*  
Sultonposhsho Ustoz – 10 yillik tajriba

🎥 Video dars:  
https://.youtu.be/z2aFIAcTOCw
    `,
    course_russia: `
🇷🇺 *Rus tili*

📚 O‘qish, yozish, nutq o‘stirish  
🔤 Grammatikani mustahkamlash  
🎭 Dialoglar orqali mashq

📅 *Dars vaqti:*  
— Payshanba, Juma

👩‍🏫 *O‘qituvchi:*  
Nasiba Azadvna – yuqori toifali ustoz

🎥 Video dars:  
https://.youtu.be/QzDE3HXu2Js
    `,
    course_math: `
➕ *Matematika*

📘 Algebra – tenglamalar, funksiyalar  
📐 Geometriya – shakllar, masalalar  
🧠 Mantiqiy fikrlashni rivojlantirish

📅 *Dars vaqti:*  
— Dushanba, Seshanba, Chorshanba, Payshanba, Juma, Shanba

👨‍🏫 *O‘qituvchi:*  
Odini bilimman – tajribasi nomalum

🎥 Video dars:  
https://.youtu.be/XIOLqoPHCJ4
    `,
    course_informatics: `
🖥 *Informatika*

⌨️ Kompyuter savodxonligi  
💻 Word, Excel, PowerPoint  
👨‍💻 Dasturlash asoslari (Python)

📅 *Dars vaqti:*  
— Seshanba, Juma

👨‍🏫 *O‘qituvchi:*  
Karimova Moxira – Sinf rahbarimiz

🎥 Video dars:  
https://.youtu.be/kqtD5dpn9C8
    `,
    course_uzbek: `
🇺🇿 *Ona tili*

📖 Grammatikani chuqur o‘rganish  
✍️ Insho yozish qoidalari  
📝 Matn tahlili va nutq madaniyati

📅 *Dars vaqti:*  
— Chorshanba, Payshanba – 12:00

👩‍🏫 *O‘qituvchi:*  
Manzura opa – Tajribasi 1 toifali

🎥 Video dars:  
https://.youtu.be/jwPHq5JxT8E
    `,
  };

  const images = {
    course_english: "https://.i.ibb.co/9pQmZdp/english.jpg",
    course_russia: "https://.i.ibb.co/94Qjqxp/russian.jpg",
    course_math: "https://.i.ibb.co/g4Fm2ch/math.jpg",
    course_informatics: "https://.i.ibb.co/YXpzLY3/it.jpg",
    course_uzbek: "https://.i.ibb.co/4f9LtyX/uzbek.jpg",
  };

  if (names[data]) {
    bot.sendMessage(chatId, `📘 Siz *${names[data]}* fanini tanladingiz!`, { parse_mode: "Markdown" });
    bot.sendPhoto(chatId, images[data]);
    bot.sendMessage(chatId, info[data], { parse_mode: "Markdown", disable_web_page_preview: false });
  }

  if (data.startsWith("reply_")) {
    const userChatId = parseInt(data.split("_")[1]);
    bot.sendMessage(chatId, `✍️ Foydalanuvchiga javob yuboring (chatId: ${userChatId}):`);
    usersData = usersData.map(u => u.chatId === chatId ? { ...u, replyingTo: userChatId } : u);
  }

  bot.answerCallbackQuery(query.id);
});
console.log("Bot ishga tushdi...")
