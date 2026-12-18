document.addEventListener("DOMContentLoaded", () => {
  // Заполнение данных на странице
  document.getElementById("serverBadge").textContent = FAMILY_CONFIG.server;
  document.getElementById("familyTitle").textContent = FAMILY_CONFIG.name;
  document.getElementById("familyTagline").textContent = FAMILY_CONFIG.tagline;
  document.getElementById("aboutText").textContent = FAMILY_CONFIG.about;
  document.getElementById("primeTime").textContent = FAMILY_CONFIG.primeTime;

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Контакты
  const socialContainer = document.getElementById("socialLinks");
  const platforms = [
    { key: "discord", label: "Discord" },
    { key: "telegram", label: "Telegram" },
    { key: "vk", label: "ВКонтакте" }
  ];
  platforms.forEach(p => {
    const url = FAMILY_CONFIG.contacts[p.key];
    if (url && !url.includes("ваша_ссылка") && !url.includes("ваш_")) {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.className = "social-btn";
      a.textContent = p.label;
      socialContainer.appendChild(a);
    }
  });

  // Состав
  const rosterGrid = document.getElementById("rosterGrid");
  FAMILY_CONFIG.roster.forEach(member => {
    const card = document.createElement("div");
    card.className = "member-card";
    card.innerHTML = `
      <div>
        <div class="member-nick">${member.nick}</div>
        <div class="member-role">${member.role}</div>
      </div>
      <span class="rank-badge tag-${member.tag}">${member.rank}</span>
    `;
    rosterGrid.appendChild(card);
  });

  // Правила
  const rulesList = document.getElementById("rulesList");
  FAMILY_CONFIG.rules.forEach((rule, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="rule-num">${index + 1}.</span><span>${rule}</span>`;
    rulesList.appendChild(li);
  });

  // Отправка формы
  const form = document.getElementById("applyForm");
  const statusMsg = document.getElementById("statusMsg");
  const submitBtn = document.getElementById("submitBtn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Отправка...";
    statusMsg.className = "status-msg";

    const data = {
      nick: document.getElementById("nick").value.trim(),
      lvlAge: document.getElementById("lvlAge").value.trim(),
      contact: document.getElementById("contact").value.trim(),
      aboutPlayer: document.getElementById("aboutPlayer").value.trim()
    };

    const requests = [];

    // 1. Отправка в Telegram
    const tg = FAMILY_CONFIG.notifications.telegram;
    if (tg.enabled && tg.botToken && !tg.botToken.includes("ВСТАВЬТЕ")) {
      const text =
        `🔥 <b>Новая заявка в ${FAMILY_CONFIG.name}</b>\n\n` +
        `👤 <b>Ник:</b> ${data.nick}\n` +
        `📊 <b>LVL / Возраст:</b> ${data.lvlAge}\n` +
        `📞 <b>Связь:</b> ${data.contact}\n` +
        `📝 <b>О себе:</b> ${data.aboutPlayer}`;

      requests.push(
        fetch(`https://telegram.org{tg.botToken}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: tg.chatId,
            text: text,
            parse_mode: "HTML"
          })
        })
      );
    }

    // 2. Отправка в Discord (Webhook)
    const dc = FAMILY_CONFIG.notifications.discord;
    if (dc.enabled && dc.webhookUrl && !dc.webhookUrl.includes("ВСТАВЬТЕ")) {
      const payload = {
        username: FAMILY_CONFIG.name,
        embeds: [{
          title: "🔥 Новая заявка в семью",
          color: 16098851,
          fields: [
            { name: "Никнейм", value: data.nick, inline: true },
            { name: "LVL и возраст", value: data.lvlAge, inline: true },
            { name: "Контакт для связи", value: data.contact, inline: false },
            { name: "О себе и онлайн", value: data.aboutPlayer, inline: false }
          ],
          timestamp: new Date().toISOString()
        }]
      };

      requests.push(
        fetch(dc.webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })
      );
    }

    try {
      if (requests.length === 0) {
        throw new Error("Не настроены токены Telegram или Discord в файле config.js");
      }
      const results = await Promise.all(requests);
      const allOk = results.every(res => res.ok);

      if (allOk) {
        statusMsg.textContent = "✅ Заявка успешно отправлена! Ожидайте сообщения от руководства.";
        statusMsg.classList.add("status-success");
        form.reset();
      } else {
        throw new Error("Ошибка при отправке. Проверьте правильность токена или вебхука.");
      }
    } catch (err) {
      statusMsg.textContent = "❌ " + err.message;
      statusMsg.classList.add("status-error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Отправить анкету";
    }
  });
});
