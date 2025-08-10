import React, { useState, useEffect, useRef } from "react";
import { useFormContext, useWatch } from "react-hook-form";

const ACSSelectSearch = ({
  label,
  options = [],
  register,
  errors,
  placeholder = "সিলেক্ট করুন ",
  resetTrigger = false,
}) => {
  const { control } = useFormContext();
  const fieldName = register?.name;
  const fieldValue = useWatch({ control, name: fieldName });
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  const wrapperRef = useRef(null);

  const { name, onChange, onBlur, ref } = register;
  const filteredOptions = React.useMemo(() => {
    if (!searchTerm) return options;

    const searchLower = searchTerm.toLowerCase();
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(searchLower)
    );
  }, [searchTerm, options]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        const selectedOption = options.find((o) => o.value === selectedValue);
        setSearchTerm(selectedOption ? selectedOption.label : "");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedValue, options]);

  const handleSelect = (option) => {
    setSelectedValue(option.value);
    setSearchTerm(option.label);
    setIsOpen(false);
    onChange && onChange({ target: { name, value: option.value } });
  };

  useEffect(() => {
    setSearchTerm("");
    setSelectedValue("");
    if (onChange && name) {
      onChange({ target: { name, value: "" } });
    }
  }, [resetTrigger]);

  useEffect(() => {
    const matched = options.find((o) => o.value === fieldValue);
    setSelectedValue(fieldValue ?? "");
    setSearchTerm(matched ? matched.label : "");
  }, [fieldValue, options]);
  return (
    <div
      className="w-full max-w-md mt-1 text-sm leading-5 relative"
      ref={wrapperRef}
    >
      <label
        htmlFor={name}
        className="block tiro-bangla-regular-italic text-gray-400 mb-1"
      >
        {label}
      </label>

      {/* Hidden input: registers with React Hook Form */}
      <input type="hidden" name={name} value={selectedValue} ref={ref} />

      {/* Search input */}
      <input
        type="text"
        id={name}
        className="w-full p-3 text-gray-100 bg-gray-900 border border-gray-600 rounded-md outline-none placeholder-gray-300 focus:border-indigo-300"
        placeholder={placeholder}
        value={searchTerm}
        onClick={() => setIsOpen(true)}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setIsOpen(true);
        }}
        onBlur={onBlur}
        autoComplete="off"
      />

      {/* Dropdown */}
      {isOpen && (
        <ul className="absolute z-10 w-full max-h-48 overflow-auto bg-gray-900 border border-gray-600 rounded-md mt-1 text-white">
          {filteredOptions?.length > 0 ? (
            filteredOptions?.map((option, i) => (
              <li
                key={i}
                className="p-3 cursor-pointer hover:bg-indigo-600"
                onClick={() => handleSelect(option)}
              >
                {option?.label}
              </li>
            ))
          ) : (
            <li className="p-3 text-gray-500">কোনো তথ্য নেই</li>
          )}
        </ul>
      )}

      {/* Validation error */}
      {errors && <span className="text-xs text-red-500">{errors}</span>}
    </div>
  );
};

export default ACSSelectSearch;
