const FAMILY_CONFIG = {
  name: "STARK COMPANY",
  server: "Amazing Online",
  tagline: "Влияние. Дисциплина. Капитал.",
  about: "Старк Компани — закрытое объединение амбициозных игроков. Мы контролируем ключевые бизнес-направления, участвуем в семейных мероприятиях и поддерживаем каждого участника.",
  primeTime: "16:00 – 23:00 МСК",

  contacts: {
    discord: "https://discord.gg",
    telegram: "https://t.me",
    vk: "https://vk.com"
  },

  notifications: {
    telegram: {
      enabled: true,
      proxyUrl: "https://" + "tg-proxy.terrriki." + "workers.dev",
      botToken: "9232590217:AAECImU6-VsKX1_5ApncdI10agCUpNilP_g",
      chatId: "-1005686316674",
      topicId: 5
    },
    discord: {
      enabled: false,
      webhookUrl: "ВСТАВЬТЕ_ССЫЛКУ_НА_WEBHOOK"
    }
  },

  rules: [
    "Уважительное отношение ко всем участникам Старк Компани и соблюдение субординации.",
    "Обязательное присутствие в голосовом канале Discord во время семейных сборов и стрел.",
    "Запрещено сливать внутреннюю информацию, склад и финансы семьи третьим лицам.",
    "Соблюдение правил проекта Amazing Online; грубые нарушения наказываются исключением.",
    "Активное участие в жизни семьи и помощь новичкам состава."
  ],

  roster: [
    { nick: "Vladimir_Kornilov", role: "Директор (5)", rank: "Директор", tag: "leader" },
    { nick: "Anatoly_Kornilov", role: "Заместитель (4)", rank: "Заместитель", tag: "deputy" },
    { nick: "Sergei_Voronov", role: "Заместитель (4)", rank: "Заместитель", tag: "deputy" },
    { nick: "Vladislav_Merzov", role: "Заместитель (4)", rank: "Заместитель", tag: "deputy" },
    { nick: "Ivan_Rublev", role: "Заместитель (4)", rank: "Заместитель", tag: "deputy" }
  ]
};
