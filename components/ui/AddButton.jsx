"use client";
import React from "react";

const AddButton = ({ title = "Add", onClick }) => {
  return (
    <div className="relative inline-block m-2 group cursor-pointer">
      <button
        onClick={onClick}
        className="relative z-10 flex items-center justify-center h-[2.5em] px-4 text-white text-base font-bold rounded-[0.625em] overflow-hidden bg-black cursor-pointer hover:bg-gray-800"
      >
        <svg
          height={20}
          width={20}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="mr-2 fill-current"
        >
          <path d="M0 0h24v24H0z" fill="none" />
          <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2z" />
        </svg>
        <span className="relative z-10">{title}</span>
        <span className="pointer-events-none  cursor-pointer absolute inset-0 z-0 transition-transform duration-500 transform scale-x-0 skew-x-[-20deg] group-hover:scale-x-100"></span>
      </button>
    </div>
  );
};

export default AddButton;
