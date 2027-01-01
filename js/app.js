// 2:59 dan sanaydigan taymer. 00:00 da to'xtaydi
const end = Date.now() + 179 * 1000;
const min = document.getElementById("min");
const sec = document.getElementById("sec");
const ticking = setInterval(() => {
  const left = Math.max(0, Math.round((end - Date.now()) / 1000));
  min.textContent = String(Math.floor(left / 60)).padStart(2, "0");
  sec.textContent = String(left % 60).padStart(2, "0");
  if (left === 0) clearInterval(ticking);
}, 1000);

const modal = document.getElementById("modal");
document.querySelectorAll("[data-open]").forEach((button) => button.addEventListener("click", () => modal.showModal()));
document.getElementById("close").addEventListener("click", () => modal.close());
// Oynadan tashqariga bosilsa, yopiladi
modal.addEventListener("mousedown", (e) => {
  const box = modal.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) modal.close();
});

const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");

function phoneDigits() {
  let digits = phoneInput.value.replace(/\D/g, "");
  if (digits.length > 9 && digits.startsWith("998")) digits = digits.slice(3);
  return digits.slice(0, 9);
}

function setError(id, message, input) {
  document.getElementById(id).textContent = message;
  if (input) input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

phoneInput.addEventListener("input", () => {
  // Kursor o'rtada bo'lsa, tahrirlashga xalaqit bermaymiz
  if (phoneInput.selectionStart === phoneInput.value.length) {
    const d = phoneDigits();
    phoneInput.value = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(" ");
  }
  setError("phoneError", "", phoneInput);
});
nameInput.addEventListener("input", () => setError("nameError", "", nameInput));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const d = phoneDigits();
  const nameOk = setError("nameError", name.length < 2 ? "Ismingizni yozing" : "", nameInput);
  const phoneOk = setError("phoneError", d.length !== 9 ? "Operator kodi bilan 9 ta raqam kiriting" : "", phoneInput);
  if (!nameOk) return nameInput.focus();
  if (!phoneOk) return phoneInput.focus();

  const now = new Date();
  const zone = { timeZone: "Asia/Tashkent" };
  const lead = {
    Ism: name,
    TelefonRaqam: `+998 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7)}`,
    SanaSoat: `${now.toLocaleDateString("en-GB", zone)} - ${now.toLocaleTimeString("en-GB", zone)}`,
  };
  try {
    localStorage.setItem("formData", JSON.stringify(lead));
    window.location.href = "./thankYou.html";
  } catch {
    setError("formError", "Brauzer ma’lumotni saqlashga ruxsat bermadi. Sahifani oddiy oynada oching.");
  }
});
