import { RiShoppingBag4Line } from 'react-icons/ri';
import { useState } from 'react';
import logo from '/pizzashop.svg';

const navLinks = [['Home', '#'], ['Menu', '#menu'], ['Events', '#event'], ['About Us', '#about']];

const Navbar = ({ cartCount, onCartClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <div className="container px-4">

        <div className="flex items-center justify-between mt-[25px] max-[400px]:mt-4 pt-2">

          <a href="/">
            <img src={logo} alt="logo" className="max-[400px]:h-[22px]" />
          </a>

          <ul className="hidden md:flex md:gap-10 lg:gap-20 list-none m-0 p-0 capitalize text-[#a3a3a3] font-normal md:text-[15px] lg:text-[17.88px]">
            {navLinks.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  className="
                    inline-block relative no-underline text-inherit transition-all duration-300
                    hover:bg-gradient-to-r hover:from-[#FF6432] hover:to-[#FFA228]
                    hover:bg-clip-text hover:text-transparent
                    after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2
                    after:-bottom-[14px] after:w-0 after:h-0 after:rounded-full
                    after:bg-gradient-to-r after:from-[#FF6432] after:to-[#FFA228] after:transition-all
                    hover:after:w-3 hover:after:h-3
                  "
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-[26px]">

            <button className="
              hidden md:block cursor-pointer md:w-[130px] lg:w-[163px] h-10 rounded-full
              text-white font-medium md:text-[15px] lg:text-[17.74px]
              bg-gradient-to-r from-[#FF5D29] to-[#FE9C1C] border-none
            ">
              Log in
            </button>

            <button
              onClick={onCartClick}
              className="
                relative cursor-pointer w-10 h-10 rounded-full
                flex items-center justify-center border-none
                bg-gradient-to-r from-[#FF6432] to-[#FFA228]
              "
            >
              <RiShoppingBag4Line className="text-white w-7 h-[27px]" />
              {cartCount > 0 && (
                <span className="
                  absolute -top-[6px] -right-[6px] min-w-5 h-5 rounded-full
                  bg-white text-[#FF5924] text-[11px] font-bold leading-none
                  flex items-center justify-center px-1
                ">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
              className="flex md:hidden flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1"
            >
              <span className="block w-[27.72px] h-[2px] rounded-sm bg-gradient-to-r from-[#FF6432] to-[#FFA228] transition-all" />
              <span className="block w-[27.72px] h-[2px] rounded-sm bg-gradient-to-r from-[#FF6432] to-[#FFA228] transition-all" />
              <span className="block w-[27.72px] h-[2px] rounded-sm bg-gradient-to-r from-[#FF6432] to-[#FFA228] transition-all" />
            </button>
          </div>
        </div>

        <ul className={`
          md:hidden flex flex-col list-none mx-0 mt-4 mb-0 p-0
          overflow-hidden transition-all duration-[350ms] ease-in-out
          ${menuOpen ? 'max-h-[300px]' : 'max-h-0'}
        `}>
          {navLinks.map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="
                  block py-[14px] no-underline capitalize text-[#a3a3a3]
                  text-[16px] border-b border-[#f0f0f0] transition-colors duration-200
                  hover:bg-gradient-to-r hover:from-[#FF6432] hover:to-[#FFA228]
                  hover:bg-clip-text hover:text-transparent
                  [&:last-of-type]:border-b-0
                "
              >
                {label}
              </a>
            </li>
          ))}
          <li className="pt-[14px] pb-1">
            <button className="
              block w-full h-11 rounded-full cursor-pointer border-none
              text-white font-medium text-[16px]
              bg-gradient-to-r from-[#FF5D29] to-[#FE9C1C]
            ">
              Log in
            </button>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;