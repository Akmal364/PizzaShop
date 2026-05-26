import Argentina from '/pizzas/Argentina.png';
import Gribnaya from '/pizzas/Gribnaya.png';
import Meat from '/pizzas/Meat.png';
import Cheese from '/pizzas/Cheese.png';
import Italianx2 from '/pizzas/Italianx2.png';
import about from '/about.png';
import pizza from '/pizza.png'
import fries from '/fries.png'

const aboutUs = () => {
  return (
<section id='about' className="relative isolate py-10 lg:py-24">
  <div className="container lg:px-[100px] px-4 flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0">

    <div className="relative flex-shrink-0 w-full lg:w-[567px] lg:h-[541px] h-[320px] lg:order-2 order-1">
      <img
        src={about}
        alt="about"
        className="w-full h-full object-cover rounded-[18px] lg:rounded-none"
      />
      <img
        src={pizza}
        alt="pizza"
        className="absolute top-[-40px] lg:top-[-90px] right-[-10px] lg:right-[-20px] w-[130px] h-[130px] lg:w-[230px] lg:h-[230px] object-contain z-10"
      />
      <img
        src={fries}
        alt="fries"
        className="absolute bottom-[-20px] lg:bottom-[-30px] left-[-10px] lg:left-[-30px] w-[100px] h-[100px] lg:w-[230px] lg:h-[230px] object-contain z-10"
      />
    </div>

    <div className="flex flex-col flex-1 min-w-0 lg:order-1 order-2 w-full mt-4 lg:mt-0">
      <h2 className="font-extrabold text-white text-[42px] lg:text-[69px] leading-[109.5%] mb-4 lg:mb-5">
        About us
      </h2>

      <p className="text-[#a3a3a3] text-[14px] lg:text-[19.5px] leading-[1.6] lg:leading-[27px] max-w-full lg:max-w-[459px] mb-6 lg:mb-10">
        In just a couple of years, we have opened 6 outlets in different cities: Kazan,
        Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop the
        network in other major cities of Russia.
      </p>

      <div className="relative h-[130px] lg:h-[180px] w-full lg:w-[590px] my-3 lg:my-[15px]">
        <img src={Argentina} alt="Argentina" className="absolute w-[100px] h-[100px] lg:w-[150px] lg:h-[150px] -rotate-[10deg] rounded-full object-cover z-1" />
        <img src={Gribnaya} alt="Gribnaya" className="absolute top-[-30px] lg:top-[-50px] left-[45px] lg:left-[65px] w-[100px] h-[100px] lg:w-[150px] lg:h-[150px] rounded-full object-cover z-2" />
        <img src={Meat} alt="Meat" className="absolute top-[-10px] left-[85px] lg:left-[120px] w-[115px] h-[115px] lg:w-[170px] lg:h-[170px] rounded-full object-cover z-[-1]" />
        <img src={Cheese} alt="Cheese" className="absolute top-[-30px] lg:top-[-50px] left-[125px] lg:left-[180px] w-[115px] h-[115px] lg:w-[170px] lg:h-[170px] rounded-full object-cover z-2" />
        <img src={Italianx2} alt="Italianx2" className="absolute left-[175px] lg:left-[260px] w-[100px] h-[100px] lg:w-[150px] lg:h-[150px] rounded-full object-cover z-[-1]" />
      </div>

      <p className="text-[#a3a3a3] text-[14px] lg:text-[19.5px] leading-[1.6] lg:leading-[27px] max-w-full lg:max-w-[433px] mt-2 lg:mt-0">
        The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of
        employees, smoothly performing work in order to receive / prepare / form /
        deliver customer orders on time.
      </p>
    </div>

  </div>
</section>
  )
}

export default aboutUs
