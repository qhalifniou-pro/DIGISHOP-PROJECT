import { WHATSAPP_NUMBER, STORE_NAME } from './config';

export const formatRp = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('digishop_cart') || '[]');
  } catch {
    return [];
  }
}

export function saveCart(cart) {
  localStorage.setItem('digishop_cart', JSON.stringify(cart));
}

export function generalWaText() {
  return `Halo ${STORE_NAME}, saya ingin bertanya tentang produk digital.`;
}

export function orderWhatsAppMessage(order) {
  const items = order.items
    .map((i) => `- ${i.name} (${i.qty}x) = ${formatRp(i.subtotal)}`)
    .join('\n');
  return (
    `Halo ${STORE_NAME}, saya ingin konfirmasi pesanan.\n\n` +
    `ID Pesanan: ${order.id}\n` +
    `Nama: ${order.customer.name}\n` +
    `Email: ${order.customer.email}\n\n` +
    `Pesanan:\n${items}\n\n` +
    `Total: ${formatRp(order.total)}\n` +
    `Metode Pembayaran: ${order.paymentMethod}\n` +
    (order.note ? `Catatan: ${order.note}\n` : '') +
    `\nMohon info langkah pembayaran & pengiriman file digitalnya. Terima kasih.`
  );
}
