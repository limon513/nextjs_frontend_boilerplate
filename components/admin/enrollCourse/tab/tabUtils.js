export function getHSCYearOptions() {
  const currentYear = new Date().getFullYear();
  const years = [
    currentYear - 1,
    currentYear,
    currentYear + 1,
    currentYear + 2,
  ];

  const options = years.map((year) => {
    const shortYear = String(year).slice(-2);
    return {
      label: `HSC'${shortYear}`,
      value: `HSC ${shortYear}`,
    };
  });

  // Add the "Others" option
  options.push({
    label: "Others",
    value: "Others",
  });

  return options;
}
