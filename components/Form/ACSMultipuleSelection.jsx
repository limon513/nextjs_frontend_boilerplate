"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";

const ACSMultipuleSelector = ({
  label,
  options = [],
  placeholder = "সিলেক্ট করুন",
  register,
  errors,
  multipule = true,
  disabled = false,
}) => {
  const { control } = useFormContext();
  const wrapperRef = useRef(null);
  const [selectedValues, setSelectedValues] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const watchedValue = useWatch({
    control,
    name: register?.name,
  });

  useEffect(() => {
    if (!watchedValue || watchedValue?.length === 0) {
      setSelectedValues([]);
    } else {
      setSelectedValues(
        Array.isArray(watchedValue) ? watchedValue : [watchedValue]
      );
    }
  }, [watchedValue]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = useMemo(() => {
    if (!searchTerm) return options;
    const lower = searchTerm.toLowerCase();
    return options?.filter((opt) => opt.label.toLowerCase().includes(lower));
  }, [searchTerm, options]);

  const toggleOption = (value) => {
    if (disabled) return;

    let newValues;
    if (multipule) {
      newValues = selectedValues.includes(value)
        ? selectedValues.filter((v) => v !== value)
        : [...selectedValues, value];
    } else {
      newValues = selectedValues.includes(value) ? [] : [value];
    }

    setSelectedValues(newValues);

    register.onChange({
      target: {
        name: register.name,
        value: newValues,
      },
    });

    if (!multipule) {
      setIsOpen(false);
    }
  };

  const removeTag = (value) => {
    if (disabled) return;
    const newValues = selectedValues.filter((v) => v !== value);
    setSelectedValues(newValues);
    register.onChange({
      target: {
        name: register.name,
        value: newValues,
      },
    });
  };

  return (
    <div className="w-full max-w-md relative" ref={wrapperRef}>
      {label && (
        <label
          className={`block mb-1 tiro-bangla-regular-italic ${
            disabled ? "text-gray-500" : "text-gray-400"
          }`}
          htmlFor={label}
        >
          {label}
        </label>
      )}

      <div className="flex flex-wrap gap-2">
        {selectedValues?.map((val) => {
          const option = options.find((o) => o.value === val);
          if (!option) return null;

          return (
            <span
              key={val}
              className={`flex items-center rounded-full px-3 py-1 text-xs ${
                disabled
                  ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                  : "bg-indigo-600 text-white cursor-pointer"
              }`}
            >
              {option?.label}
              {!disabled && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeTag(val);
                  }}
                  className="ml-2 font-bold hover:text-red-300 cursor-pointer"
                >
                  ×
                </button>
              )}
            </span>
          );
        })}
      </div>

      <input
        type="text"
        className={`w-full p-2 border rounded-md outline-none bg-gray-900 border-gray-700 placeholder-gray-400 focus:border-indigo-500 ${
          disabled
            ? "cursor-not-allowed opacity-60 text-gray-500"
            : "text-white"
        }`}
        placeholder={
          selectedValues.length === 0
            ? placeholder
            : multipule
            ? "আরো সিলেক্ট করুন..."
            : placeholder
        }
        value={searchTerm}
        onChange={(e) => !disabled && setSearchTerm(e.target.value)}
        onFocus={() => !disabled && setIsOpen(true)}
        onClick={() => !disabled && setIsOpen(true)}
        autoComplete="off"
        disabled={disabled}
        readOnly={disabled}
      />

      <input
        type="hidden"
        {...register}
        value={selectedValues}
        disabled={disabled}
      />

      {isOpen && !disabled && (
        <ul className="absolute z-20 w-full max-h-48 overflow-y-auto bg-gray-900 border border-gray-700 rounded-md mt-1 shadow-lg text-white">
          {filteredOptions?.length === 0 && (
            <li className="p-2 text-gray-400">কোনো তথ্য নেই</li>
          )}
          {filteredOptions?.map((opt) => {
            const isDisabled = opt.disabled;
            return (
              <li
                key={opt.value}
                className={`flex items-center gap-2 p-2 ${
                  isDisabled
                    ? "cursor-not-allowed text-gray-500 bg-gray-800"
                    : "cursor-pointer hover:bg-indigo-700"
                }`}
                onClick={() => !isDisabled && toggleOption(opt.value)}
              >
                {multipule ? (
                  <input
                    type="checkbox"
                    readOnly
                    checked={selectedValues.includes(opt.value)}
                    className="cursor-pointer"
                    disabled={isDisabled}
                  />
                ) : (
                  <input
                    type="radio"
                    readOnly
                    checked={selectedValues.includes(opt.value)}
                    className="cursor-pointer"
                    disabled={isDisabled}
                  />
                )}
                <span>{opt.label}</span>
              </li>
            );
          })}
        </ul>
      )}

      {errors && <p className="text-red-400 mt-1 text-sm">{errors}</p>}
    </div>
  );
};

export default ACSMultipuleSelector;
