import { useState } from "react";

const sizes = [22, 28, 33];

export default function PizzaCard({ pizza, onAdd }) {
  const [selectedSize, setSelectedSize] = useState(28);
  const [qty, setQty] = useState(1);
  const [showIng, setShowIng] = useState(false);
  const [toast, setToast] = useState(false);

  const unitPrice = pizza.prices[selectedSize];
  const price = (unitPrice * qty).toFixed(2).replace(".", ",");

  function handleOrder(e) {
    e.stopPropagation();
    onAdd({ name: pizza.name, size: selectedSize, qty, unitPrice });
    setToast(true);
    setTimeout(() => setToast(false), 2200);
  }

  return (
    <div className="relative pt-[80px]">
      <img
        src={pizza.image}
        alt={pizza.name}
        className="absolute top-0 left-1/2 -translate-x-1/2 z-10
          w-[159px] h-[157px] rounded-full object-cover
          drop-shadow-[0px_0px_25px_rgba(255,138,0,0.18)]"
      />
      <div className="relative bg-[#210A01] rounded-[30px] px-4 pt-20 pb-4 flex flex-col">
        <p className="font-medium text-[22px] leading-[109.5%] text-white text-center mb-1.5">{pizza.name}</p>
        <p className="font-normal text-[14px] leading-[109.5%] text-[#A3A3A3] mb-4">{pizza.desc}</p>

        <div className="flex justify-center gap-2 mb-3">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={(e) => { e.stopPropagation(); setSelectedSize(s); }}
              className={`w-10 h-10 rounded-full text-[13px] cursor-pointer transition-all
                ${selectedSize === s
                  ? "font-semibold bg-[linear-gradient(261.69deg,#FF5924_12.12%,#FFA229_86.72%)] border-2 border-[#FF5924] text-white"
                  : "font-normal bg-transparent border-[1.5px] border-[#A3A3A3] text-[#A3A3A3]"
                }`}
            >{s}</button>
          ))}
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); setShowIng(!showIng); }}
          className="w-full rounded-full py-2.5 text-[14px] font-normal mb-3 flex items-center justify-center gap-1.5 cursor-pointer transition-all border border-[#FF5924] text-[#FF5924] bg-transparent hover:bg-[#FF5924] hover:text-white"
        >
          <span className="text-base">{showIng ? "−" : "+"}</span> Ingridients
        </button>

        {showIng && (
          <div className="bg-[#2a1508] rounded-xl p-2.5 mb-3 flex flex-wrap gap-1.5">
            {pizza.ingredients.map((ing) => (
              <span key={ing} className="bg-[#3a1f08] text-[#e8a060] text-xs px-2.5 py-0.5 rounded-full">{ing}</span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-3 mt-auto">
          <span className="font-medium text-[25px] text-white leading-[109.5%]">
            {price}<sup className="text-[17px] font-bold">$</sup>
          </span>
          <div className="flex items-center gap-2.5">
            <button
              onClick={(e) => { e.stopPropagation(); setQty((q) => Math.max(1, q - 1)); }}
              className="w-[23px] h-[23px] rounded-full border border-[#A3A3A3] text-[#A3A3A3] cursor-pointer text-base flex items-center justify-center bg-transparent"
            >−</button>
            <span className="text-[#A3A3A3] font-normal text-[22px] min-w-[16px] text-center leading-[109.5%]">{qty}</span>
            <button
              onClick={(e) => { e.stopPropagation(); setQty((q) => q + 1); }}
              className="w-[23px] h-[23px] rounded-full bg-[linear-gradient(261.69deg,#FF5924_12.12%,#FFA229_86.72%)] text-white border-none cursor-pointer text-base flex items-center justify-center"
            >+</button>
          </div>
        </div>

        <button
          onClick={handleOrder}
          className="w-full rounded-full py-3 text-[17px] font-medium bg-[linear-gradient(261.69deg,#FF5924_12.12%,#FFA229_86.72%)] text-white border-none cursor-pointer shadow-[0px_7.59px_33.75px_rgba(255,107,0,0.06)] transition-transform active:scale-95"
        >Order Now</button>

        {toast && (
          <div className="absolute bottom-[72px] left-1/2 -translate-x-1/2 bg-[#FF5924] text-white text-xs px-4 py-1.5 rounded-full whitespace-nowrap z-10">
            ✓ {qty}× {pizza.name} ({selectedSize}cm) — {price}$
          </div>
        )}
      </div>
    </div>
  );
}