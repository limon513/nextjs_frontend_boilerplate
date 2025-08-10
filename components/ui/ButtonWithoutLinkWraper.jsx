"use client";

const ButtonWithoutLinkWeapper = ({
  label,
  outline = false,
  className,
  disable = false,
  onClick,
  type = "submit",
}) => {
  const buttonClass = outline
    ? "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:ring-2 hover:ring-offset-2 hover:ring-primary"
    : "bg-green-700 text-white hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 hover:ring-2 hover:ring-offset-2 hover:ring-green-400";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disable}
      className={`rounded cursor-pointer px-6 py-2 overflow-hidden group relative transition-all ease-out duration-300 ${buttonClass} ${className}`}
    >
      {/* The animated background effect */}
      <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-green-400 opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>

      {/* Text with responsive font size */}
      <span className="relative text-sm md:text-base lg:text-lg">{label}</span>
    </button>
  );
};

export default ButtonWithoutLinkWeapper;
