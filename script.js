document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("drawer");
  const closeDrawer = document.getElementById("closeDrawer");
  const bookingForm = document.getElementById("bookingForm");
  const toast = document.getElementById("toast");

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");
    toast.setAttribute("aria-hidden", "false");

    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
      toast.setAttribute("aria-hidden", "true");
    }, 3000);
  }

  function openDrawer() {
    if (drawer) drawer.classList.add("active");
  }

  function closeDrawerMenu() {
    if (drawer) drawer.classList.remove("active");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", openDrawer);
  }

  if (closeDrawer) {
    closeDrawer.addEventListener("click", closeDrawerMenu);
  }

  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) {
        closeDrawerMenu();
      }
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
        closeDrawerMenu();
      }
    });
  });

  function validateBooking(formData) {
    const errors = [];
    const name = (formData.get("name") || "").trim();
    const email = (formData.get("email") || "").trim();
    const datetime = (formData.get("datetime") || "").trim();
    const people = parseInt(formData.get("people") || "0", 10);
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    if (name.length < 2) errors.push("Nama minimal 2 karakter");
    if (!emailRegex.test(email)) errors.push("Email tidak valid");
    if (!datetime) errors.push("Tanggal & waktu wajib diisi");
    if (isNaN(people) || people < 1) errors.push("Jumlah orang minimal 1");

    return errors;
  }

  function formatDateTime(datetimeValue) {
    if (!datetimeValue) return "-";

    const dt = new Date(datetimeValue);
    if (isNaN(dt.getTime())) return datetimeValue;

    return dt.toLocaleString("id-ID", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(bookingForm);
      const errors = validateBooking(data);

      if (errors.length > 0) {
        showToast(errors[0]);
        return;
      }

      const name = (data.get("name") || "").trim();
      const email = (data.get("email") || "").trim();
      const datetime = (data.get("datetime") || "").trim();
      const people = (data.get("people") || "").toString().trim();
      const notes = (data.get("notes") || "").trim() || "-";

      const formattedDateTime = formatDateTime(datetime);

      const message =
        `Halo Rumah Sate, saya ingin melakukan reservasi.\n\n` +
        `Nama: ${name}\n` +
        `Email: ${email}\n` +
        `Tanggal & Waktu: ${formattedDateTime}\n` +
        `Jumlah Orang: ${people}\n` +
        `Catatan: ${notes}`;

      const phoneNumber = "6285658874357";
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

      showToast("Mengalihkan ke WhatsApp...");

      setTimeout(() => {
        window.open(whatsappUrl, "_blank");
        bookingForm.reset();
      }, 500);
    });
  }

  document.querySelectorAll(".btn-order").forEach((btn) => {
    btn.addEventListener("click", () => {
      showToast("Menu dipilih. Silakan lanjut ke booking.");
      const bookingSection = document.querySelector("#booking");
      if (bookingSection) {
        setTimeout(() => {
          bookingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }, 300);
      }
    });
  });
});