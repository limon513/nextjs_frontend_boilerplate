import React from "react";

const PageBackground = ({ children }) => {
  return (
    <div className="bg-gray-100 overflow-hidden relative z-10">
      {children}
      <div className="w-32 md:w-64 h-96 md:h-full bg-gray-200 bg-opacity-20 absolute -top-64 md:-top-96 right-20 md:right-32 rounded-full pointer-events-none -rotate-45 transform -z-10"></div>
      <div className="w-56 h-full bg-gray-200 bg-opacity-10 absolute -bottom-80 -z-10 left-44 rounded-full pointer-events-none -rotate-45 transform"></div>
    </div>
  );
};

export default PageBackground;
