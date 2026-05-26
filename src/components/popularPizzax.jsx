import PizzaCard from "./pizzaCard";

const popularPizzas = [
  {
    name: "Argentina",
    image: "/pizzas/Argentina.png",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 5.99, 28: 7.35, 33: 9.5 },
    ingredients: ["Beef", "Onion", "Potato", "Tomato", "Mozzarella", "Olives", "Oregano"],
  },
  {
    name: "Gribnaya",
    image: "/pizzas/Gribnaya.png",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 4.99, 28: 6.35, 33: 8.5 },
    ingredients: ["Mushrooms", "Onion", "Cream sauce", "Mozzarella", "Thyme", "Garlic"],
  },
  {
    name: "Tomato",
    image: "/pizzas/Tomato.png",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 5.99, 28: 7.35, 33: 9.5 },
    ingredients: ["Tomato", "Basil", "Mozzarella", "Olives", "Garlic", "Olive oil"],
  },
  {
    name: "Italian x2",
    image: "/pizzas/Italianx2.png",
    desc: "Filling: onion, potato, tomato, mushrooms, cheese, olives, meat...",
    prices: { 22: 6.99, 28: 8.35, 33: 10.5 },
    ingredients: ["Onion", "Potato", "Tomato", "Mushrooms", "Cheese", "Olives", "Meat"],
  },
];

export default function PopularPizzas({ onAdd }) {
  return (
    <section className="pb-16">
      <div className="container mx-auto px-6">
        <div className="relative h-[286px] rounded-[34px] overflow-hidden mb-10
          bg-[url('/banner.png')] bg-center bg-cover">
          <div className="absolute inset-0 flex items-center justify-center">
            <h2
              style={{ textShadow: "0px 11.59px 10.23px rgba(14,4,4,0.38)" }}
              className="font-medium text-[clamp(28px,4vw,43px)] leading-[108.5%] text-white text-center tracking-[0.12em] uppercase"
            >
              Most Popular Pizza
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularPizzas.map((pizza) => (
            <PizzaCard key={pizza.name} pizza={pizza} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  );
}