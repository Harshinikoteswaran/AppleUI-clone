import React, { useRef } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const products = [
  { name: "Mac", image: "/assets/mac.png" },
  { name: "iPhone", image: "/assets/iphone.png" },
  { name: "iPad", image: "/assets/ipad.png" },
  { name: "Apple Watch", image: "/assets/iwatch.png" },
  { name: "AirPods", image: "/assets/airpods.png" },
  { name: "AirTag", image: "/assets/airtag.png" },
  { name: "Apple TV 4K", image: "/assets/appletv.png" },
  { name: "HomePod", image: "/assets/homepod.png" },
  { name: "Accessories", image: "/assets/acc.png" },
];

const ProductRow = () => {
  const scrollRef = useRef(null);

  const scroll = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const handleWheelScroll = (e) => {
    e.preventDefault();
    scroll(e.deltaY);
  };

  return (
    <section className="relative bg-gray-100 py-10 px-4 group">
      {/* Left Arrow */}
      <button
        onClick={() => scroll(-200)}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition md:opacity-100"
      >
        <MdChevronLeft className="w-6 h-6" />
      </button>

      {/* Scrollable Row */}
      <div
        ref={scrollRef}
        onWheel={handleWheelScroll}
        className="overflow-x-auto scroll-smooth scrollbar-hide px-2"
      >
        <div className="flex flex-nowrap md:gap-20 lg:gap-24 gap-7 mt-10 ">
          {products.map((product, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-30 md:w-30 flex flex-col items-center "
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-30 h-16 ml-3 md:w-30 md:h-20  object-contain"
              />
              <p className="text-md mt-2">{product.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll(200)}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition md:opacity-100"
      >
        <MdChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
};

export default ProductRow;
