import { useState } from 'react';

const TOKEN = "8712940528:AAFgNk8PjnEvp6ZXK8X3cQ5kndfzI_KsZRk";
const CHAT_ID = "6546534687";

export default function CartModal({ open, onClose, cart, onRemove, onClear }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const total = cart.reduce((sum, i) => sum + i.total, 0).toFixed(2);

  async function sendToTelegram() {
    if (!cart.length) return;
    setSending(true);

    const lines = cart.map(
      (i, idx) => `${idx + 1}. 🍕 ${i.name} — ${i.size}cm × ${i.qty} шт. = ${i.total.toFixed(2)}$`
    );

    const text = `
🛒 Новый заказ с сайта

${lines.join('\n')}

💰 Итого: ${total}$
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: text }),
      });

      if (response.ok) {
        setSent(true);
        onClear();
        setTimeout(() => { onClose(); setSent(false); }, 2500);
      } else {
        alert("Error sending message ❌");
      }
    } catch (error) {
      alert("Something went wrong ❌");
      console.error(error);
    } finally {
      setSending(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-[#140500] border border-[#3a1508] rounded-[32px] w-full max-w-[520px] mx-4 p-7 shadow-[0_0_60px_rgba(255,100,50,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#210A01] text-[#a3a3a3] text-xl flex items-center justify-center hover:text-white transition-colors"
        >×</button>

        <h2 className="font-extrabold text-[28px] text-white mb-6">🛒 Your Order</h2>

        {cart.length === 0 ? (
          <p className="text-[#a3a3a3] text-center py-10 text-[17px]">Cart is empty</p>
        ) : sent ? (
          <div className="flex flex-col items-center gap-3 py-10">
            <span className="text-5xl">✅</span>
            <p className="text-white font-bold text-[20px]">Order sent!</p>
            <p className="text-[#a3a3a3]">We'll contact you soon 🍕</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3 mb-6 max-h-[340px] overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between bg-[#210A01] rounded-[18px] px-4 py-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white font-semibold text-[16px]">{item.name}</span>
                    <span className="text-[#a3a3a3] text-[13px]">
                      {item.size} cm · {item.qty} pcs · {item.unitPrice.toFixed(2)}$ each
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-white font-bold text-[18px]">{item.total.toFixed(2)}$</span>
                    <button
                      onClick={() => onRemove(idx)}
                      className="w-7 h-7 rounded-full bg-[#3a1508] text-[#ff6432] text-sm flex items-center justify-center hover:bg-[#ff6432] hover:text-white transition-all"
                    >×</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mb-6 px-1">
              <span className="text-[#a3a3a3] text-[17px]">Total:</span>
              <span className="text-white font-extrabold text-[26px]">{total}$</span>
            </div>

            <button
              onClick={sendToTelegram}
              disabled={sending}
              className="w-full h-[56px] rounded-full text-white font-semibold text-[18px] bg-gradient-to-r from-[#FF5E2A] to-[#FE9C1C] hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {sending
                ? <span className="animate-spin text-2xl">⏳</span>
                : <><span>📲</span> Send order via Telegram</>
              }
            </button>
          </>
        )}
      </div>
    </div>
  );
}