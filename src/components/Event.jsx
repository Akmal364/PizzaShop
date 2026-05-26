import img1 from "../assets/event-1.png";
import img2 from "../assets/event-2.png";
import img3 from "../assets/event-3.png";
import img4 from "../assets/event-4.png";
import img5 from "../assets/event-5.png";
import img6 from "../assets/event-6.png";
import img7 from "../assets/event-7.png";
import bacon from "../assets/bacon.png";
import buritto from "../assets/buritto.png";
import coffee from "../assets/coffee.png";


export default function App() {
  const cards = [
    {
      id: "div1",
      title: "HOW WE COOKING",
      img: img1,
      className: "col-span-2 row-span-2",
    },
    {
      id: "div2",
      title: "OUR BLOG",
      img: img2,
      className: "col-span-2 row-span-2 col-start-3",
    },
    {
      id: "div3",
      title: "TWO PIZZA FOR 1 PRICE",
      img: img3,
      className: "col-span-3 row-span-2 row-start-3",
    },
    {
      id: "div4",
      title: "KITCHEN TOUR",
      img: img4,
      className: "col-span-3 row-span-2 col-start-4 row-start-3",
    },
    {
      id: "div5",
      title: "FREE COFFEE FOR 3 PIZZA",
      img: img5,
      className: "col-span-2 row-span-2 row-start-5",
    },
    {
      id: "div6",
      title: "OUR INSTAGRAM",
      img: img6,
      className: "col-span-2 row-span-2 col-start-3 row-start-5",
    },
    {
      id: "div7",
      title: "WHERE ARE YOU CHOOSE US?",
      img: img7,
      className: "col-span-2 row-span-2 col-start-5 row-start-5",
    },
  ];

  return (
    <section id="event" className="mt-4 lg:mt-[50pxpx] flex items-center justify-center px-4 sm:px-6 py-6">
  <div className="container relative">

    <img className="hidden lg:block absolute top-[250px] left-[-100px] w-[220px] h-[220px] z-[2]" src={bacon} alt="bacon" />
    <img className="hidden lg:block absolute top-[350px] left-[1140px] w-[300px] h-[300px] z-[2]" src={buritto} alt="buritto" />
    <img className="hidden lg:block absolute top-[850px] left-[-100px] w-[210px] h-[210px] z-[2]" src={coffee} alt="coffee" />

    <div className="flex flex-col gap-3 lg:hidden">
      <div className="text-center mb-1">
        <h2 className="font-extrabold text-[42px] leading-[110%] text-white mb-2">
          Events
        </h2>
        <p className="font-normal text-[14px] leading-[1.6] text-[#a3a3a3]">
          There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!
        </p>
      </div>

      {cards.map((card) => (
        <div
          key={card.id}
          className="relative overflow-hidden rounded-[18px] cursor-pointer group h-[200px]"
        >
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-4 gap-y-3">
            <p className="font-medium text-[18px] text-white leading-[1.3]">
              {card.title}
            </p>
            <button className="w-[140px] px-4 py-2 rounded-full text-white bg-[linear-gradient(261.69deg,_#FF5D29_12.12%,_#FE9C1C_86.72%)] transition duration-300 active:scale-95 font-medium text-[13px]">
              More
            </button>
          </div>
        </div>
      ))}
    </div>

    <div className="hidden lg:grid grid-cols-6 grid-rows-6 gap-[10px] auto-rows-[100px]">


      {cards.slice(0, 2).map((card) => (
        <div
          key={card.id}
          className={`relative overflow-hidden rounded-[18px] cursor-pointer group ${card.className}`}
        >
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-4 gap-y-[48px]">
            <p className="font-medium text-[25.09px] text-white mb-3 leading-[1.3]">
              {card.title}
            </p>
            <button className="w-[204px] px-6 py-2 rounded-full text-white bg-[linear-gradient(261.69deg,_#FF5D29_12.12%,_#FE9C1C_86.72%)] transition duration-300 hover:scale-105 font-medium text-[15.38px]">
              More
            </button>
          </div>
        </div>
      ))}

      <div className="col-start-5 col-end-7 row-start-1 row-end-3 flex flex-col justify-center items-end text-right">
        <h2 className="font-extrabold text-[69.17px] leading-[110%] text-white mb-3">
          Events
        </h2>
        <p className="font-normal text-[19.56px] leading-[1.6] text-[#a3a3a3]">
          There are regular events in our pizzeria that will <br /> allow you to eat delicious food for a lower price!
        </p>
      </div>

      {cards.slice(2).map((card) => (
        <div
          key={card.id}
          className={`relative overflow-hidden rounded-[18px] cursor-pointer group ${card.className}`}
        >
          <img
            src={card.img}
            alt={card.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-4 gap-y-[48px]">
            <p className="uppercase text-white mb-3 leading-[1.3] font-medium text-[25.09px]">
              {card.title}
            </p>
            <button className="w-[204px] px-6 py-2 rounded-full text-white bg-[linear-gradient(261.69deg,_#FF5D29_12.12%,_#FE9C1C_86.72%)] transition duration-300 hover:scale-105 font-medium text-[15.38px]">
              More
            </button>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>
  );
}
