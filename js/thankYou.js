// Havolalarni faqat qo'shtirnoqlar orasiga qo'ying

const SHEET_URL = "https://script.google.com/macros/s/AKfycbyZxaby810JED2l6o5ZNg_MUz6IMVUs2A7C5PObuPbTZBadlnKU4SSPvrxbcA4uM4z-/exec";
const TELEGRAM_URL = "";
const title = document.getElementById("statusTitle");
const text = document.getElementById("statusText");
const retry = document.getElementById("retry");
const telegram = document.getElementById("telegram");

function show(heading, message, failed) {
  title.textContent = heading;
  text.textContent = message;
  retry.hidden = !failed;
  telegram.hidden = failed || !TELEGRAM_URL;
}

async function sendFormData() {
  const raw = localStorage.getItem("formData");
  if (raw) {
    retry.disabled = true;
    try {
      if (!SHEET_URL) throw new Error("SHEET_URL hali qo'yilmagan");
      const lead = JSON.parse(raw);
      const body = new FormData();
      body.append("sheetName", "Lead");
      body.append("Ism", lead.Ism);
      body.append("Telefon raqam", lead.TelefonRaqam);
      body.append("Royhatdan o'tgan vaqti", lead.SanaSoat);
      const response = await fetch(SHEET_URL, { method: "POST", body });
      const answer = await response.text();
      // Apps Script xato bo'lsa ham 200 qaytarishi mumkin, shuning uchun javob ichini ham tekshiramiz
      if (!response.ok || /"(result|status)"\s*:\s*"error"|"(ok|success)"\s*:\s*false/.test(answer)) {
        throw new Error(answer.slice(0, 200));
      }
      localStorage.removeItem("formData");
    } catch (error) {
      console.error("Ariza yuborilmadi:", error);
      show("Ariza yuborilmadi", "Internetni tekshiring va qayta yuboring. Yozgan ma’lumotlaringiz saqlangan.", true);
      return;
    } finally {
      retry.disabled = false;
    }
  }
  show("Siz ro‘yxatdan o‘tdingiz", TELEGRAM_URL ? "Dars havolasi Telegram kanalda beriladi. Kanalga qo‘shilib oling." : "Dars 29-30-aprel va 1-may kunlari soat 20:00 da.", false);
}

if (TELEGRAM_URL) telegram.href = TELEGRAM_URL;
retry.addEventListener("click", sendFormData);
sendFormData();
