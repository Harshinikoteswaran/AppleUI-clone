import React from "react";

const Section = ({ title, subtitle, image, isDark }) => {
  if (!title && !subtitle && !image) return null; // Do not render empty section
  return (
    <section className={`p-10 ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <h2 className="text-3xl font-bold">{title}</h2>
      <p className="text-lg">{subtitle}</p>
      {image && <img src={image} alt="" className="mt-4" />}
    </section>
  );
};

export default Section;
