const ACSRadioButton = ({ label, options, register, errors, name }) => {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-row items-center gap-3">
        <label
          className="block text-gray-400 tiro-bangla-regular-italic"
          htmlFor={label}
        >
          {label}ঃ
        </label>
        {options?.map((option, index) => (
          <div key={index} className="flex items-center">
            <input
              type="radio"
              id={option?.value}
              name={name}
              value={option?.value}
              {...register}
              className="mr-1"
            />
            <label htmlFor={option.value} className="text-gray-300">
              {option.label}
            </label>
          </div>
        ))}
      </div>

      {errors && <span className="text-xs text-red-500">{errors}</span>}
    </div>
  );
};

export default ACSRadioButton;

{
  /* <ASCRadioButton
  label={"Gender"}
  options={[
    {
      label: "HSC Batch",
      value: "HSC",
    },
    {
      label: "HSC Batch",
      value: "HSC",
    },
  ]}
  register={register("gender")}
  errors={errors?.password?.message}
  name={"gender"}
/> */
}
