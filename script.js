const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelectorAll("[data-package]").forEach((link) => {
  link.addEventListener("click", () => {
    const choice = document.getElementById("packageChoice");
    if (choice) choice.value = link.dataset.package;
  });
});

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const selectedPackage = document.getElementById("packageChoice").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !selectedPackage) {
    alert("অনুগ্রহ করে নাম, মোবাইল নম্বর ও প্যাকেজ নির্বাচন করুন।");
    return;
  }

  const text = [
    "আসসালামু আলাইকুম। ইকরা হজ কাফেলা ট্যুরস এন্ড ট্রাভেলস-এর ওয়েবসাইট থেকে যোগাযোগ করছি।",
    `নাম: ${name}`,
    `মোবাইল: ${phone}`,
    `প্যাকেজ: ${selectedPackage}`,
    message ? `বার্তা: ${message}` : ""
  ].filter(Boolean).join("\n");

  const whatsappUrl = `https://wa.me/8801743741039?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener");
});

document.getElementById("currentYear").textContent = new Date().getFullYear();
