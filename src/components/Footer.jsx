import { FaFacebook, FaInstagram } from 'react-icons/fa';
import logo from '/pizzashop.svg';
import { SlSocialTwitter } from 'react-icons/sl';

const Footer = () => {
  return (
    <div className="bg-[linear-gradient(245.71deg,#170A00_4.96%,#170600_33.7%,#0F0700_68.41%,#170A00_96.42%)]">
      <div className="container py-8 px-4 lg:px-6">

        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-x-[84px]">

          <a href="/" className="mb-6 lg:mb-0 shrink-0">
            <img src={logo} alt="logo" />
          </a>

          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:flex lg:flex-row lg:gap-x-[84px] lg:items-start">

            <div>
              <h4 className="mb-3 text-[#A3A3A3] text-[19.6px] tracking-[-0.02em]">Home</h4>
              <ul className="list-none flex flex-col gap-2 p-0 m-0">
                <li><a href="#home" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">To Order</a></li>
                <li><a href="#about" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">About us</a></li>
                <li><a href="#event" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Events</a></li>
                <li><a href="#menu" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Menu</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[#A3A3A3] text-[19.6px] tracking-[-0.02em]">Events</h4>
              <ul className="list-none flex flex-col gap-2 p-0 m-0">
                <li><a href="#event" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">3 Pizza 1 Free Coffee</a></li>
                <li><a href="#event" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">2 Pizza for 1 Price</a></li>
                <li><a href="#event" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Kitchen Tour</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[#A3A3A3] text-[19.6px] tracking-[-0.02em]">Menu</h4>
              <ul className="list-none flex flex-col gap-2 p-0 m-0">
                <li><a href="#menu" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Show All</a></li>
                <li><a href="#menu" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Seaproducts</a></li>
                <li><a href="#menu" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Vegan</a></li>
                <li><a href="#menu" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Meat</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[#A3A3A3] text-[19.6px] tracking-[-0.02em]">About Us</h4>
              <ul className="list-none flex flex-col gap-2 p-0 m-0">
                <li><a href="#about" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Our History</a></li>
                <li><a href="#about" className="text-[#515151] text-[17.7px] tracking-[-0.02em] no-underline">Why We?</a></li>
              </ul>
            </div>

          </div>
        </div>

        <div className="flex items-center justify-between mt-10 lg:mt-[97px]">
          <a
            href="tel:+79373335533"
            className="text-[18px] lg:text-[20.9px] tracking-[-0.02em] no-underline bg-[linear-gradient(261.69deg,#FF612E_12.12%,#FFA32B_86.72%)] bg-clip-text text-transparent"
          >
            +7 (937) 333-55-33
          </a>

          <div className="flex items-center gap-x-[10.47px]">
            <a target="_blank" rel="noreferrer" href="https://www.instagram.com/bellissimouz/" className="text-[#FF612E] text-2xl"><FaInstagram /></a>
            <a target="_blank" rel="noreferrer" href="https://x.com/tooting_pizza" className="text-[#FF612E] text-2xl"><SlSocialTwitter /></a>
            <a target="_blank" rel="noreferrer" href="https://www.facebook.com/bellissimouz" className="text-[#FF612E] text-2xl"><FaFacebook /></a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;