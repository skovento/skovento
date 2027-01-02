/** A ten-digit number is an Indian mobile number without its country code. */
export function whatsApp(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return "https://wa.me/" + (digits.length === 10 ? "91" : "") + digits;
}

export function dial(phone: string) {
  return "tel:" + phone.replace(/[^+0-9]/g, "");
}
