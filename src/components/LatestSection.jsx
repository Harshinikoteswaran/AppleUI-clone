import React from "react";

const latestItems = [
  {
    title: "iPhone 16 Pro",
    subtitle: "Apple Intelligence",
    price: "From ₹119900.00‡",
    badge: "",
    image: "/assets/iphone16.jpeg",
    bgColor: "bg-black text-white",
  },
  {
    title: "Save on Mac and iPad for college, choose AirPods or an eligible accessory.",
    subtitle: "LIMITED-TIME OFFER",
    price: "",
    badge: "🎓",
    image: "/assets/backtoschool.jpeg",
    bgColor: "bg-white text-black",
  },
  {
    title: "MacBook Air",
    subtitle: "Apple Intelligence",
    price: "From ₹99900.00‡",
    badge: "",
    image: "/assets/macbook.jpeg",
    bgColor: "bg-blue-100 text-black",
  },
  {
    title: "iPad Air",
    subtitle: "Apple Intelligence",
    price: "From ₹59900.00‡",
    badge: "",
    image: "/assets/ipad-air.jpeg",
    bgColor: "bg-green-100 text-black",
  },
  {
    title: "Apple Watch Series 9",
    subtitle: "Thinstant classic",
    price: "From ₹99900.00‡",
    badge: "",
    image: "/assets/watch.jpeg",
    bgColor: "bg-purple-100 text-black",
  }
];

const LatestSection = () => {
  return (
    <section className="bg-[#f5f6f8] px-6 py-12 pl-14">
  <h2 className="text-3xl md:text-4xl font-bold  mb-8 mt-5">
    <span className="text-black">The latest. </span>
    <span className="text-gray-500 ">Take a look at what’s new right now.</span>
  </h2>

  {/* Scrollable row, scrolls on all screen sizes */}
  <div className="overflow-x-auto scrollbar-hide scroll-smooth mt-20 ">
    <div className="flex gap-6 ">
      {latestItems.map((item, index) => (
        <div
          key={index}
          className={`rounded-2xl overflow-hidden p-6 min-w-[300px] max-w-[320px] ${item.bgColor} shadow-md transform transition duration-300 hover:scale-105 hover:z-10 will-change-transform hover:p-6`}
        >
          {item.subtitle && (
            <p className="text-sm font-semibold uppercase text-black-600 mb-2">
              {item.subtitle}
            </p>
          )}
          <h3 className="text-xl font-bold leading-tight mb-2">{item.title}</h3>
          {item.price && <p className="mt-1 text-sm">{item.price}</p>}
          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              className="w-full mt-4 rounded-xl object-contain"
            />
          )}
        </div>
      ))}
    </div>
  </div>
</section>

  );
};

export default LatestSection;
