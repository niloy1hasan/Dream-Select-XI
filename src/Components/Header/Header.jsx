import React from 'react';
import banner from '../../assets/banner-main.png'

const Header = () => {
    return (
        <header className="max-w-[1320px] w-11/12 mx-auto mt-3 flex flex-col gap-3 justify-center items-center text-center py-16 bg-[#131313] bg-[url('./bg-shadow.png')] bg-cover bg-center rounded-3xl">
            <img src={banner} alt="" className="h-[180px] w-fit" />
            <h1 className="text-4xl text-white font-bold w-11/12 mt-3">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className="text-[20px] text-white/70 font-normal w-11/12 my-1.5">Beyond Boundaries Beyond Limits</p>
            <button className="btn bg-[#E7FE29] border-3 px-7 font-bold mt-2 text-[#131313] py-5 border-[#131313] outline-2 outline-[#E7FE29] rounded-lg">Claim Free Credit</button>
        </header>
    );
};

export default Header;