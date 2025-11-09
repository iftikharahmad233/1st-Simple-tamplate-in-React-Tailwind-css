import React from "react";
// import Typed from "react-typed";


function Banner() {
  return (
    <div className="bg-[#26dffb] py-[100px]">
      <div className="max-w-[1240px] my-[130px] mx-auto text-center font-bold">
        <div className="text-xl md:text-3xl">
          Learn with us
        </div>

        <div className="text-white text-[40px] md:text-[70px]">
          Grow with us
        </div>

        <div className="text-white text-2xl md:text-4xl">
          Learn
          {/* <Typed
            strings={["Here you can find anything", "khan", "ali"]}
            typeSpeed={40}
            backSpeed={50}
            loop
          /> */}
        </div>
        <button className="bg-black text-white p-3 rounded">Get Started</button>

      </div>
    </div>
  );
}

export default Banner;
