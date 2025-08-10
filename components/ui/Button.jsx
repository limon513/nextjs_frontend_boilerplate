"use client";
import Link from "next/link";

const Button = ({ label, className, href = "#", outline = false }) => {
  const buttonClass = outline
    ? "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:ring-2 hover:ring-offset-2 hover:ring-primary"
    : "bg-primary text-white hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 hover:ring-2 hover:ring-offset-2 hover:ring-green-400";

  return (
    <Link href={href} passHref>
      <div
        className={`rounded px-6 py-2 overflow-hidden group relative transition-all ease-out duration-300 ${className} ${buttonClass}`}
      >
        {/* The animated background effect */}
        <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>

        {/* Text with responsive font size */}
        <span className={`relative text-sm md:text-base lg:text-lg`}>
          {label}
        </span>
      </div>
    </Link>
  );
};

export default Button;
