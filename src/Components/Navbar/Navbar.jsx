import React from 'react';
import logo from '../../assets/logo.png'
import coin from '../../assets/dollar.png'

const Navbar = () => {
    return (
        <nav className="navbar flex items-center bg-base-100 max-w-[1320px] w-11/12 mx-auto mt-3">
            <div className="flex-1">
                <a className="text-xl"><img className="w-[54px] h-[54px]" src={logo} alt="" /></a>
            </div>
            <div className="flex gap-5">
                <ul className="hidden lg:flex menu menu-horizontal px-1 text-[#131313]/70">
                    <li><a>Home</a></li>
                    <li><a>Fixture</a></li>
                    <li><a>Teams</a></li>
                    <li><a>Schedules</a></li>
                </ul>
                <div className="flex gap-1 cursor-pointer items-center font-semibold border border-[#131313]/10 py-2.5 px-3 rounded-[12px]">
                    <span>5000000000</span>
                    <span>Coin</span>
                    <img className="h-[20px] w-[20px] ml-1.5" src={coin} alt="" />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;