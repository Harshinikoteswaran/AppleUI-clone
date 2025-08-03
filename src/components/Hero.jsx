import React from "react";
import Button from "./Button";
import { FaLandmark, FaQuestion, FaUser } from "react-icons/fa";

const Hero = () => {
  return (
<div className="mt-5 w-full px-6 py-10 md:px-16 md:py-12 bg-gray-100">
  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 md:mt-10 ">
    
    {/* Left Section */}
    <div className="lg:w-1/2 pl-5">
      <h1 className="text-4xl md:text-5xl font-bold  text-black">
        Store.{" "}
        <span className="text-gray-600">
          The best way to buy the products you love.
        </span>
      </h1>
    </div>

    {/* Right Section */}
    <div className=" flex flex-col gap-10 pr-5 ">

      {/* Help Card */}
      <div className="flex items-center gap-4">
        <FaUser className="text-3xl shrink-0" />
        <div>
          <p className="text-base md:text-lg">Need shopping help?</p>
          <a className="text-blue-600 hover:underline cursor-pointer">
            Ask a Specialist
          </a>
        </div>
      </div>

      {/* Question Card */}
      <div className="flex items-center gap-4">
        <FaQuestion className="text-3xl shrink-0" />
        <div>
          <p className="text-base md:text-lg">Have a question?</p>
          <a className="text-blue-600 hover:underline cursor-pointer">
            Find a Store
          </a>
        </div>
      </div>
    </div>

  </div>
</div>



  );
};

export default Hero;
