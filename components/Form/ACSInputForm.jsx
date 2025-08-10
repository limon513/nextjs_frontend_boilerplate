import { useContext, useState } from "react";
import { FormDoubleValueContext } from "./Form";
import { FaRegEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import cn from "../utlis/cn";

const ACSInputForm = ({
  label,
  type,
  register,
  errors,
  placeholder,
  className,
}) => {
  const { double } = useContext(FormDoubleValueContext);
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordType = type === "password";
  const inputType = isPasswordType
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <div className="w-full mt-1 text-sm leading-5 my-4">
      <label
        className="block text-gray-400 mb-1 tiro-bangla-regular-italic"
        htmlFor={label}
      >
        {label}
      </label>
      {/* <input
        type={type}
        id={label}
        {...register}
        placeholder={placeholder}
        className={cn(
          `w-full p-3 text-gray-100 bg-gray-900 ${className} border tiro-bangla-regular border-gray-600 rounded-md outline-none placeholder-gray-300 placeholder:text-xs`,
          {
            "md:grid-cols-2 w-full": double,
            "grid-cols-1 w-full": !double,
            "focus:border-indigo-300": true,
          }
        )}
      /> */}
      <div className="relative">
        <input
          type={inputType}
          id={label}
          {...register}
          placeholder={placeholder}
          className={cn(
            `w-full p-3 pr-10 text-gray-100 bg-gray-900 ${className} border tiro-bangla-regular border-gray-600 rounded-md outline-none placeholder-gray-300 placeholder:text-xs`,
            {
              "md:grid-cols-2 w-full": double,
              "grid-cols-1 w-full": !double,
              "focus:border-indigo-300": true,
            }
          )}
        />
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            {showPassword ? <FaRegEye size={18} /> : <FaEyeSlash size={18} />}
          </button>
        )}
      </div>
      {errors && <span className="text-xs text-red-500">{errors}</span>}
    </div>
  );
};

export default ACSInputForm;
