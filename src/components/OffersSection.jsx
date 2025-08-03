import React from "react";

const OffersSection = () => {
  return (
    <div className="bg-[#f5f5f7] py-10 px-4 md:px-12 pt-10">
      <h2 className="text-2xl md:text-3xl font-semibold text-[#1d1d1f]">
        Savings and offers.
        <span className="text-[#6e6e73] font-normal">
          {" "}Exclusive deals, special stores and more.
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {/* Card 1 */}
        <div className="relative  rounded-2xl overflow-hidden shadow-md transform transition duration-300 hover:scale-[1.02] hover:shadow-lg">
          <img
            src="/assets/edu-macbook.jpeg"
            alt="Student Mac Offer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 p-5 flex flex-col justify-start text-white rounded-2xl">
            <p className="text-xl font-semibold uppercase mb-1">Mac for Students</p>
            <h3 className="text-2xl md:text-5xl font-bold leading-snug">
              Best in class. <br /> In college and beyond.
            </h3>
            <p className="text-lg mt-1">
              Whatever college throws your way, <br /> Mac has your back.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative  rounded-2xl overflow-hidden shadow-md transform transition duration-300 hover:scale-[1.02] hover:shadow-lg">
          <img
            src="/assets/edu.jpeg"
            alt="Student Mac Offer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 p-10 flex flex-col justify-end text-white rounded-2xl">
            <p className="text-xl font-semibold uppercase mb-1">Mac for Students</p>
            <h3 className="text-2xl md:text-5xl font-bold ">
              Best in class. <br /> In college and beyond.
            </h3>
            <p className="text-lg mt-1">
              Whatever college throws your way, <br /> Mac has your back.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OffersSection;
