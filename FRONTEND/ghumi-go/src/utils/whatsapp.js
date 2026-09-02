export function openWhatsApp(phone, message = "") {
  if (!phone) return;

  const cleanPhone = phone.replace(/\D/g, "");

  const indianPhone =
    cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  const url = `https://wa.me/${indianPhone}?text=${encodeURIComponent(
    message
  )}`;

  window.open(url, "_blank", "noopener,noreferrer");
}