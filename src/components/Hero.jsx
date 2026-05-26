import { CiPlay1 } from 'react-icons/ci'
import img from '/heroimg.jpg'
import pizza from '/pizza.png'
import fries from '/fries.png'
import left from '/heroleft.png'
import { PiLightningFill } from 'react-icons/pi'

const Hero = ({ onOrderClick }) => {
  return (
    <div id='home' className="container">
      <div className="flex flex-col lg:flex-row items-center justify-between lg:min-h-[850px] gap-x-12 pt-8 pb-16 lg:py-0">


        <div className="relative w-full flex justify-center lg:hidden mb-6">

          <img
            src={pizza}
            alt="pizza"
            className="absolute -top-[60px] right-[10px] w-[130px] drop-shadow-[0_4px_20px_rgba(255,78,21,0.4)] z-10"
          />

          <div className="relative w-[220px] h-[330px] mx-auto">
            <img
              src={left}
              alt="hero"
              className="w-full h-full object-cover rounded-[32px] drop-shadow-[0_4px_33px_rgba(255,78,21,0.29)]"
            />
          </div>

          <img
            src={fries}
            alt="fries"
            className="absolute -bottom-[40px] left-[10px] w-[120px] drop-shadow-[0_4px_20px_rgba(255,78,21,0.3)] z-10"
          />
        </div>


        <div className="flex flex-col max-w-full lg:max-w-[538px] gap-5 w-full items-center lg:items-start text-center lg:text-left mt-10 lg:mt-0">
          <h1 className="font-extrabold text-[42px] sm:text-[56px] lg:text-[69px] leading-[109.5%] text-white">
            The Fastest <br /> Pizza{' '}
            <PiLightningFill className="inline-block text-[#FF6432] text-[36px] sm:text-[46px] lg:text-[56px] -rotate-[10deg]" />
            Delivery
          </h1>

          <p className="text-[#A3A3A3] text-[14px] sm:text-[18px] lg:text-[19.5px] leading-[30px] max-w-[411px]">
            We will deliver juicy pizza for your family in 30 minutes, if the courier is late –{' '}
            <span className="text-white font-bold">pizza is free</span>!
          </p>

          <div className="flex items-center mt-2 w-fit rounded-full border border-[#FF6432]">
            <button
              onClick={onOrderClick}
              className="w-[150px] sm:w-[180px] h-[50px] sm:h-[56px] rounded-full text-white font-medium text-[17px] sm:text-[20px] bg-gradient-to-r from-[#FF5E2A] to-[#FE9C1C] hover:opacity-90 transition-opacity"
            >
              To order
            </button>
            <a href="#menu">
              <button className="w-[130px] sm:w-[160px] h-[50px] sm:h-[56px] rounded-full font-medium text-[15px] sm:text-[18px] bg-gradient-to-r from-[#FF6432] to-[#FFA228] bg-clip-text text-transparent hover:opacity-80 transition-opacity px-4">
                Pizza-Menu
              </button>
            </a>
          </div>

          <div className="flex flex-col gap-2 items-center lg:items-start">
            <p className="text-[#A3A3A3] text-[14px] sm:text-[19.5px]">Cooking process:</p>
            <div className="relative w-[180px] sm:w-[212px] h-[130px] sm:h-[160px]">
              <img
                src={img}
                alt="recipe"
                className="w-full h-full object-cover rounded-[23px] drop-shadow-[0_4px_29px_rgba(255,78,21,0.1)]"
              />
              <button className="absolute inset-0 m-auto w-[52px] sm:w-[60px] h-[52px] sm:h-[60px] rounded-full bg-[#1D0800] flex items-center justify-center shadow-[0_4px_24px_rgba(255,61,0,0.67),0_4px_33px_#000] hover:scale-105 transition-transform">
                <CiPlay1 className="text-[#FF6432] text-[22px] sm:text-[26px] translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-[456px] h-[684px] flex-shrink-0 hidden lg:block">
          <img
            src={left}
            alt="hero"
            className="w-full h-full object-cover rounded-[46px] drop-shadow-[0_4px_33px_rgba(255,78,21,0.29)]"
          />
          <img
            src={pizza}
            alt="pizza"
            className="absolute -top-[130px] -right-[75px] w-[251px] drop-shadow-[0_4px_20px_rgba(255,78,21,0.4)]"
          />
          <img
            src={fries}
            alt="fries"
            className="absolute -bottom-[80px] -left-[120px] w-[226px] drop-shadow-[0_4px_20px_rgba(255,78,21,0.3)]"
          />
        </div>

      </div>
    </div>
  )
}

export default Hero
