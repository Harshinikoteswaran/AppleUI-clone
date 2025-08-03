import React from "react";

const cards = [
  {
    title: (
      <span className="font-semibold text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text">
        Apple Intelligence.
      </span>
    ),
    subtitle: (
      <>
        <span className="font-bold text-black">
          Write, express yourself and get things done effortlessly.
        </span>

      </>
    ),
    image: "/assets/appleintelligence.jpeg", 
    description: "",
  },
  {
    title: <span className="text-gray-800 font-semibold">APPLE STORE APP</span>,
    subtitle: (
      <span className="text-black font-bold">
        Let them know it’s on the way.
      </span>
    ),
    description:
      "Send a digital gift message that’s easy to schedule, fun to give and fun to get.",
    image:  "/assets/gift.jpeg"
  },
  {
    title: (
      <span className="text-black font-bold">
       We've got you covered.
      </span>
    ),
    subtitle: "AppleCare+",
    description: "AppleCare+ gives you expert technical support and hardware coverage from the people who know your products best.",
    image: "/assets/applecare.jpeg",
    
  },
   {
    title: (
      <span className="text-black font-bold">
      HOME
      </span>
    ),
    subtitle: "",
    description: "See how Apple products and services work together to create a seamless experience.",
    image: "/assets/homekit.jpeg",

  }
];

const AppleStoreScrollableCards = () => {
  return (
    <section className="bg-[#f5f6f8] px-6 py-12 w-full">
      <h2 className="text-2xl md:text-3xl font-bold mb-8">
        <span className="text-black">The Apple experience.</span>{" "}
        <span className="text-gray-500">
          Do even more with Apple products and services.
        </span>
      </h2>

      {/* Horizontal Scroll */}
      <div className="overflow-x-auto scroll-smooth scrollbar-hide">
        <div className="flex gap-6 h-90 w-100 mt-7">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-md p-6 min-w-[320px] max-w-[380px] transition-transform duration-300 hover:scale-[1.03] flex flex-col justify-between"
            >
              {/* Content */}
              <div className="mb-4 pt-10">
                {card.title && (
                  <div className="text-lg md:text-xl mb-2">{card.title}</div>
                )}
                {card.subtitle && (
                  <div className="text-xl md:text-2xl font-bold mb-2">
                    {card.subtitle}
                  </div>
                )}
                {card.description && (
                  <p className="text-gray-700 text-base mb-4">
                    {card.description}
                  </p>
                )}
              </div>

              {/* Image */}
              {card.image && (
                <img
                  src={card.image}
                  alt="Apple Experience"
                  className="rounded-xl w-full object-contain"
                />
              )}

              {/* Icons */}
              {card.icons && (
                <div className="flex flex-wrap justify-center gap-4 mt-6">
                  {card.icons.map((icon, i) => (
                    <img
                      key={i}
                      src={icon}
                      alt="Apple Service Icon"
                      className="w-12 h-12 object-contain"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppleStoreScrollableCards;
