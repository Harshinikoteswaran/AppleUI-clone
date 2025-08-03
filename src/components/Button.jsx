import React from "react";

const Button = ({ text }) => {
  return (
    <button className="text-blue-600 hover:underline text-sm font-medium">
      {text}
    </button>
  );
};

export default Button;
