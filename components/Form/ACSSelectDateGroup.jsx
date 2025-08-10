"use client";
import React, { useEffect, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

const ACSSelectButtonGroup = ({
  label,
  registerMain,
  registerSub,
  errorMain,
  errorSub,
  placeholder = "সময়সীমা",
}) => {
  const { control, setValue } = useFormContext();
  const fieldNameMain = registerMain?.name;
  const fieldValueMain = useWatch({ control, name: fieldNameMain });

  const fieldNameSub = registerSub?.name;
  const fieldValueSub = useWatch({ control, name: fieldNameSub });

  const options = [
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
    { label: "Yearly", value: "yearly" },
  ];

  const getYearOptions = (startYear = new Date().getFullYear() - 1) => {
    const endYear = new Date().getFullYear() + 2;
    return Array.from(
      { length: endYear - startYear + 1 },
      (_, i) => startYear + i
    );
  };

  const [selected, setSelected] = useState("daily");

  const handleMainChange = (e) => {
    const value = e.target.value;
    setSelected(value);
    setValue(fieldNameMain, value);
    setValue(fieldNameSub, "");
  };

  const sharedInputClasses =
    "p-3 rounded-md w-full outline-none border border-[#374151] bg-[#111827] text-[#F3F4F6] focus:border-[#A78BFA]";

  const renderSubInput = () => {
    switch (selected) {
      case "daily":
        return (
          <input type="date" {...registerSub} className={sharedInputClasses} />
        );
      case "weekly":
        return (
          <input type="week" {...registerSub} className={sharedInputClasses} />
        );
      case "monthly":
        return (
          <input type="month" {...registerSub} className={sharedInputClasses} />
        );
      case "yearly":
        return (
          <select {...registerSub} className={sharedInputClasses}>
            <option value="" disabled>
              বছর নির্বাচন করুন
            </option>
            {getYearOptions().map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        );
      default:
        return (
          <input type="date" {...registerSub} className={sharedInputClasses} />
        );
    }
  };

  // useEffect(() => {
  //   if (!fieldValueMain) {
  //     setSelected("daily");
  //     setValue(fieldNameMain, "daily");
  //   } else {
  //     setSelected(fieldValueMain);
  //   }
  // }, [fieldValueMain, fieldNameMain, setValue]);

  useEffect(() => {
    setSelected(() => fieldValueMain || "");
  }, [fieldValueMain, fieldValueSub, options]);
  return (
    <div className="w-full max-w-md text-sm my-4">
      <label className="block text-[#9CA3AF] mb-1 tiro-bangla-regular-italic">
        {label}
      </label>
      <div className="flex gap-2 items-start">
        {/* Main Select */}
        <div className="basis-1/3 flex flex-col">
          <select
            {...registerMain}
            defaultValue=""
            className={sharedInputClasses}
            onChange={handleMainChange}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options?.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
          {errorMain && (
            <span className="text-xs text-red-500 mt-1">{errorMain}</span>
          )}
        </div>

        {/* Sub Input */}
        <div className="flex-1 basis-2/3 flex flex-col">
          {renderSubInput()}
          {!errorMain && errorSub && (
            <span className="text-xs text-red-500 mt-1">{errorSub}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ACSSelectButtonGroup;
