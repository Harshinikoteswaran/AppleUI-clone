import React from "react";
import { FaCreditCard, FaMobileAlt, FaApple, FaSmile } from "react-icons/fa";

const benefits = [
  {
    icon: <FaCreditCard size={32} className="text-green-600" />,
    title: "No Cost EMI.",
    subtitle: "Plus Instant Cashback.",
  },
  {
    icon: <FaMobileAlt size={32} className="text-blue-600" />,
    title: (
      <>
        <span className="text-blue-600 font-semibold">Exchange your smartphone,</span>
        <br />
        get ₹2850.00–₹62200.00 in credit towards a new one.*
      </>
    ),
  },
  {
    icon: (
      <FaApple
        size={32}
        style={{
          background: "linear-gradient(to right, #ff6a00, #ee0979, #00c6ff, #7ee8fa)",
          WebkitBackgroundClip: "text",
          color: "transparent",
        }}
      />
    ),
    title: (
      <>
        <span className="font-semibold bg-gradient-to-r from-red-400 via-purple-500 to-green-400 bg-clip-text text-transparent">
          Customise your Mac.
        </span>
      </>
    ),
  },
  {
    icon: <FaSmile size={32} className="text-purple-500" />,
    title: (
      <>
        <span className="font-bold">Make them yours.</span>
        <br />
        <span className="text-purple-500 font-semibold">
          Engrave names and more for free.
        </span>
      </>
    ),
  },
];

const AppleStoreDifference = () => {
  return (
    <section className="bg-gray-100 px-6 py-12 w-full">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 pb-5">
        <span className="text-black">The Apple Store difference.</span>{" "}
        <span className="text-gray-500">Even more reasons to shop with us.</span>
      </h2>

      <div className="overflow-x-auto md:overflow-visible scroll-smooth scrollbar-hide">
        <div className="flex md:flex-wrap gap-6  ">
          {benefits.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md p-7 min-w-[280px] max-w-[320px] md:flex-1 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="mb-4">{item.icon}</div>
              <div className="text-lg leading-snug pb-2">{item.title}</div>
              {item.subtitle && (
                <p className="text-md text-gray-800 mt-2 font-medium">{item.subtitle}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppleStoreDifference;
