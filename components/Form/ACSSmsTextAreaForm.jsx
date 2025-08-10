"use client";
import { useContext, useState } from "react";
import cn from "../utlis/cn";
import { FormDoubleValueContext } from "./Form";
import IconSmsDraftsMenu from "../common/smsSend/IconMenu/IconSmsDraftsMenu";

const ACSSmsTextAreaForm = ({
  label,
  register,
  errors,
  placeholder,
  rows = 8,
  className,
  maxLength = 300,
  drafsValue,
  setDrafsValue,
}) => {
  const { double } = useContext(FormDoubleValueContext);

  return (
    <div className="w-full relative">
      <label
        className="block text-gray-400 mb-1 tiro-bangla-regular-italic"
        htmlFor={label}
      >
        {label}
      </label>
      <textarea
        id={label}
        {...register}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        value={drafsValue}
        onChange={(e) => setDrafsValue(e.target.value)}
        className={cn(
          `w-full p-3 text-gray-100 bg-gray-900 ${className} border tiro-bangla-regular border-gray-600 rounded-md outline-none placeholder-gray-300 placeholder:text-xs`,
          {
            "md:grid-cols-2 w-full": double,
            "grid-cols-1 w-full": !double,
            "focus:border-indigo-300": true,
          }
        )}
      />
      {/* Character counter */}
      <div className="absolute bottom-3 right-3 text-xs text-gray-400">
        {drafsValue.length} / {maxLength}
      </div>
      <div className="absolute top-9 right-3 text-xs text-gray-400">
        <IconSmsDraftsMenu
          drafsValue={drafsValue}
          setDrafsValue={setDrafsValue}
        />
      </div>
      {errors && <span className="text-xs text-red-500">{errors}</span>}
    </div>
  );
};

export default ACSSmsTextAreaForm;
