const ACSCustomSelector = ({
  label,
  name,
  options,
  register,
  error,
  placeholder,
  onChange,
  disabled,
}) => {
  return (
    <div className="w-full max-w-md mt-1 text-sm leading-5">
      <label className="block text-gray-400 mb-1" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        {...register}
        onChange={onChange}
        defaultValue=""
        disabled={disabled}
        className="w-full p-3 text-gray-100 bg-gray-900 border border-gray-600 rounded-md outline-none placeholder-gray-300 focus:border-indigo-300"
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options?.map((option, index) => (
          <option key={index} value={option.value} disabled={option?.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default ACSCustomSelector;
