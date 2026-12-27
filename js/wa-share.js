@@ -1,48 +1,61 @@
export function normalizeWaNumber(phone) {
  const digits = String(phone || "").replace(/[^0-9]/g, "");
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  if (digits.startsWith("62")) return digits;
  return "62" + digits;
}
export function normalizeWaPhone(rawPhone = "") {
  let digits = String(rawPhone).replace(/\D/g, "");
  if (!digits) return "";

export function buildProgressMessage({ name, stamps, target = 10, action = "progress", cardUrl = "" }) {
  const sisa = Math.max(0, target - stamps);
  if (action === "claim") {
    return `Terima kasih ${name}! Reward kopi gratis di *Titik Kumpul Coffee* sudah berhasil diklaim. Siklus stempel baru dimulai dari 0/${target}. Sampai jumpa di kedai!${cardUrl ? `\n\nLihat kartu: ${cardUrl}` : ""}`;
  if (digits.startsWith("00")) {
    digits = digits.slice(2);
  }
  if (stamps >= target) {
    return `Halo ${name}! 🎉 Stempel *Titik Kumpul Coffee* kamu sudah PENUH (*${stamps}/${target}*). Yuk mampir dan klaim kopi gratis kamu di kasir!${cardUrl ? `\n\nLihat kartu: ${cardUrl}` : ""}`;
  if (digits.startsWith("62")) {
    return digits;
  }
  if (stamps === 0) {
    return `Halo ${name}, selamat datang di *Titik Kumpul Loyalty*! Kumpulkan ${target} stempel untuk dapat 1 kopi gratis.${cardUrl ? `\n\nKartu digital kamu: ${cardUrl}` : ""}`;
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return `Halo ${name}! Progres stempel *Titik Kumpul Coffee* kamu sekarang *${stamps}/${target}*. Tinggal *${sisa} stempel lagi* menuju kopi gratis!${cardUrl ? `\n\nLihat kartu: ${cardUrl}` : ""}`;
  return `62${digits}`;
}

export async function shareCardToWhatsApp({ phone, message, blob, fileName = "kartu-tikum.png" }) {
  const waNumber = normalizeWaNumber(phone);
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  if (blob && navigator.canShare) {
    const file = new File([blob], fileName, { type: "image/png" });
    if (navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: message });
        return { method: "web-share" };
      } catch (err) {
        if (err.name === "AbortError") return { method: "cancelled" };
      }
    }
export function buildCustomerWaMessage(member = {}, cardUrl = "") {
  const name = member.name || "Pelanggan";
  const stamps = Number(member.stamps ?? 0);
  const maxStamps = Number(member.maxStamps ?? 10);
  const claims = Number(member.claims ?? 0);
  const remaining = Math.max(0, maxStamps - stamps);

  const lines = [
    `Halo ${name}, terima kasih telah mampir ke *Titik Kumpul Coffee* (@tikum.pangkep).`,
    `Stempel Anda saat ini: *${stamps}/${maxStamps}*` +
      (remaining > 0 ? ` (kurang ${remaining} lagi untuk gratis).` : " (sudah bisa klaim minuman gratis!)."),
    `Total klaim reward: ${claims}x.`
  ];

  if (cardUrl) {
    lines.push(`Cek kartu digital Anda: ${cardUrl}`);
  }

  if (blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  return lines.join("\n");
}

export function buildWaUrl(phone, text = "") {
  const normalized = normalizeWaPhone(phone);
  if (!normalized) return "";
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${normalized}${query}`;
}

export function openCustomerWhatsApp(member = {}, cardUrl = "") {
  const phone = member.phone || member.wa || member.phoneNormalized || "";
  const normalized = normalizeWaPhone(phone);
  if (!normalized) {
    return { ok: false, reason: "Nomor HP pelanggan belum valid." };
  }
  window.open(waUrl, "_blank", "noopener,noreferrer");
  return { method: "download-and-wa" };

  const message = buildCustomerWaMessage(member, cardUrl);
  const url = buildWaUrl(normalized, message);

  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) {
    window.location.href = url;
  }

  return { ok: true, url, phone: normalized };
}