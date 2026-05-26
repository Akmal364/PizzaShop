import { useState } from "react";
import PizzaCard from "./pizzaCard";
import Italian from '/pizzas/Italian.png';
import Venecia from '/pizzas/Venecia.png';
import Meat from '/pizzas/Meat.png';
import Cheese from '/pizzas/Cheese.png';

const categories = ["Show All", "Meat", "Vegetarian", "Sea products", "Mushroom"];

const pizzas = [
  {
    name: "Italian",
    image: Italian,
    category: "Vegetarian",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 6.99, 28: 8.35, 33: 10.5 },
    ingredients: ["Onion", "Potato", "Tomato", "Mushrooms", "Cheese", "Olives", "Meat"],
  },
  {
    name: "Venecia",
    image: Venecia,
    category: "Meat",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 5.99, 28: 7.35, 33: 9.5 },
    ingredients: ["Ham", "Pepperoni", "Cheese"],
  },
  {
    name: "Meat",
    image: Meat,
    category: "Meat",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 7.99, 28: 9.35, 33: 11.5 },
    ingredients: ["Beef", "Chicken", "Bacon"],
  },
  {
    name: "Cheese",
    image: Cheese,
    category: "Vegetarian",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 6.49, 28: 8.35, 33: 10.0 },
    ingredients: ["Mozzarella", "Cheddar"],
  },
];

export default function PizzaMenu({ onAdd }) {
  const [activeCategory, setActiveCategory] = useState("Show All");

  const filtered =
    activeCategory === "Show All"
      ? pizzas
      : pizzas.filter((p) => p.category === activeCategory);

  return (
    <section id="menu">
      <div className="py-12 pb-16">
        <div className="container px-6 xl:px-10">

          <h2 className="
            text-center mb-8 text-[48px] sm:text-[clamp(40px,6vw,56px)] lg:text-[56px] lg:mb-10
            font-extrabold leading-[109.5%] text-white
          ">
            Menu
          </h2>

          <div className="flex flex-wrap gap-[10px] sm:gap-3 lg:gap-4 mb-8 lg:mb-10 justify-start md:justify-center">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
  key={cat}
  onClick={() => setActiveCategory(cat)}
  className={`
  whitespace-nowrap cursor-pointer border-none transition-all duration-[250ms]
  min-h-[52px] px-8 rounded-[100px]
 text-[20px] leading-[109.5%] text-white
  ${isActive
    ? "bg-[linear-gradient(261.69deg,#FF5924_12.12%,#FFA229_86.72%)] shadow-[0px_5.50332px_24.4592px_rgba(255,107,0,0.18)]"
    : "bg-[#210A01] shadow-[0px_5.50332px_24.4592px_rgba(255,107,0,0.06)]"
  }
`}
>
  {cat}
</button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-[13px] md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-6 xl:gap-7 max-[360px]:grid-cols-1">
            {filtered.map((pizza) => (
              <PizzaCard key={pizza.name} pizza={pizza} onAdd={onAdd} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}