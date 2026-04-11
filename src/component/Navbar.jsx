

import currency from "../../assets/Currency.png";
import logo from "../../assets/Logo.png";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-8 fixed top-0 left-0 right-0 w-full z-50">
      <div className="flex-1 flex items-center gap-4 pl-10">
        <img src={logo} alt="Logo" className="w-10 h-10" />
        <a className="btn btn-ghost normal-case text-xl">Dream Team</a>
      </div>

      <div className="hidden md:flex gap-2 pr-6">
        <a className="btn btn-ghost">Home</a>
        <a className="btn btn-ghost">Fixture</a>
        <a className="btn btn-ghost">Teams</a>
        <a className="btn btn-ghost">Schedules</a>
      </div>

      <div className="flex-none box-border shadow-sm">
        <button className="btn btn-ghost flex items-center gap-2 px-4 font-bold pr-10">
          <span>0 Coins</span>
          <img src={currency} alt="Currency Icon" className="w-5 h-5 object-contain" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;