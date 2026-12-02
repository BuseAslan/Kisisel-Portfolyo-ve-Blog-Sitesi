// Mobil menü aç/kapat
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Menüden bir bağlantıya tıklanınca menüyü kapat
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// İletişim formu (şimdilik sadece tarayıcıda mesaj gösterir)
const form = document.getElementById("iletisimFormu");
const formMesaji = document.getElementById("formMesaji");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();

  if (!ad || !eposta || !mesaj) {
    formMesaji.style.color = "#dc2626";
    formMesaji.textContent = "Lütfen tüm alanları doldurun.";
    return;
  }

  // Gerçek bir gönderim için Formspree, EmailJS veya bir backend bağlanabilir.
  console.log("Form verisi:", { ad, eposta, mesaj });

  formMesaji.style.color = "#16a34a";
  formMesaji.textContent = `Teşekkürler ${ad}, mesajınız alındı!`;
  form.reset();
});

// Sayfa içi yumuşak kaydırma
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const hedef = document.querySelector(anchor.getAttribute("href"));
    if (hedef) {
      e.preventDefault();
      hedef.scrollIntoView({ behavior: "smooth" });
    }
  });
});