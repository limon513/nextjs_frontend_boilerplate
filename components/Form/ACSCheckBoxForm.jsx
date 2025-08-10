"use client";
import React from "react";
import { Checkbox, Col, Row } from "antd";
import { Controller, useFormContext } from "react-hook-form";

const ACSCheckboxForm = ({
  name,
  label,
  options = [],
  span = 8,
  disabled = false,
  className = "",
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = errors?.[name]?.message;

  return (
    <div className={className}>
      {label && (
        <label
          className="block text-gray-400 mb-1 tiro-bangla-regular-italic"
          htmlFor={label}
        >
          {label}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <>
            <Checkbox.Group
              {...field}
              onChange={(val) => field.onChange(val)}
              value={field.value}
              disabled={disabled}
              style={{ width: "100%" }}
            >
              <Row>
                {options?.map((opt) => (
                  <Col span={span} key={opt.value}>
                    <Checkbox
                      value={opt.value}
                      disabled={opt.disabled}
                      style={{
                        color: opt.disabled ? "#9ca3af" : "#fff",
                      }}
                    >
                      {opt.label}
                    </Checkbox>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
            {error && <p className="text-red-500 mt-1">{error}</p>}
          </>
        )}
      />
    </div>
  );
};

export default ACSCheckboxForm;

{
  /* <ACSCheckboxForm
  name="options"
  label="অপশন বাছাই করুন"
  placeholder="কোনো অপশন পাওয়া যায়নি"
  options={[
    { label: "A", value: "A" },
    { label: "B", value: "B", disabled: true },
    { label: "C", value: "C" },
    { label: "D", value: "D" },
  ]}
/>; */
}
