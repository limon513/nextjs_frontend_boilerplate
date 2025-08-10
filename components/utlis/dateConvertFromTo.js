function setBangladeshMidnight(date) {
  const utcDate = new Date(date);
  utcDate.setUTCHours(0, 0, 0, 0);
  return utcDate;
}

function setBangladeshMidnight2(date) {
  const utcDate = new Date(date);
  utcDate.setUTCHours(23, 59, 59, 999);
  return utcDate;
}

function getDateOfISOWeek(week, year) {
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const dayOfWeek = jan4.getUTCDay();
  const isoMonday = new Date(jan4);
  isoMonday.setUTCDate(jan4.getUTCDate() - ((dayOfWeek + 6) % 7));
  isoMonday.setUTCDate(isoMonday.getUTCDate() + (week - 1) * 7);
  return new Date(isoMonday);
}

export const getDateRange = (value) => {
  if (!(typeof value === "string" || value instanceof Date)) {
    throw new Error("Invalid input: must be a string or Date");
  }

  const weekMatch = /^(\d{4})-W(\d{2})$/.exec(value);
  if (weekMatch) {
    const year = parseInt(weekMatch[1], 10);
    const week = parseInt(weekMatch[2], 10);

    const start = getDateOfISOWeek(week, year);
    const end = new Date(start);
    end.setUTCDate(start.getUTCDate() + 6);

    return [
      setBangladeshMidnight(start).toISOString()?.split("T")[0],
      setBangladeshMidnight2(end).toISOString()?.split("T")[0],
    ];
  }

  const monthMatch = /^(\d{4})-(\d{2})$/.exec(value);
  if (monthMatch) {
    const year = parseInt(monthMatch[1], 10);
    const month = parseInt(monthMatch[2], 10);
    const start = new Date(year, month - 1, 2);
    const end = new Date(year, month, 1);

    return [
      setBangladeshMidnight(start).toISOString()?.split("T")[0],
      setBangladeshMidnight2(end).toISOString()?.split("T")[0],
    ];
  }

  const yearMatch = /^(\d{4})$/.exec(value);
  if (yearMatch) {
    const year = parseInt(yearMatch[1], 10);
    const start = new Date(year, 0, 2);
    const end = new Date(year, 11, 32);

    return [
      setBangladeshMidnight(start).toISOString()?.split("T")[0],
      setBangladeshMidnight2(end).toISOString()?.split("T")[0],
    ];
  }

  if (typeof value === "string" && value.includes(",")) {
    const [startStr, endStr] = value.split(",").map((s) => s.trim());
    const startDate = new Date(startStr);
    const endDate = new Date(endStr);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      console.log("Invalid date in range");
    }

    return [
      setBangladeshMidnight(startDate).toISOString()?.split("T")[0],
      setBangladeshMidnight2(endDate).toISOString()?.split("T")[0],
    ];
  }

  const date = new Date(value);
  if (!isNaN(date.getTime())) {
    return [
      setBangladeshMidnight(date).toISOString()?.split("T")[0],
      setBangladeshMidnight2(date).toISOString()?.split("T")[0],
    ];
  }

  console.log("Invalid date in range");
};

function getISOWeek(date) {
  const target = new Date(date.valueOf());
  const dayNumber = (date.getUTCDay() + 6) % 7;
  target.setUTCDate(target.getUTCDate() - dayNumber + 3);
  const firstThursday = new Date(Date.UTC(target.getUTCFullYear(), 0, 4));
  const diff = target - firstThursday;
  return 1 + Math.round(diff / (7 * 24 * 60 * 60 * 1000));
}

export const getPreviousDateValue = (value) => {
  if (typeof value === "string" && value.includes(",")) {
    const [startStr, endStr] = value.split(",").map((s) => s.trim());
    const startDate = new Date(startStr);
    const endDate = new Date(endStr);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error("Invalid date in range");
    }

    startDate.setDate(startDate.getDate() - 1);
    endDate.setDate(endDate.getDate() - 1);

    return `${startDate.toISOString().split("T")[0]},${
      endDate.toISOString().split("T")[0]
    }`;
  }

  const weekMatch = /^(\d{4})-W(\d{2})$/.exec(value);
  if (weekMatch) {
    let year = parseInt(weekMatch[1], 10);
    let week = parseInt(weekMatch[2], 10);

    if (week === 1) {
      year -= 1;
      const lastDayOfPrevYear = new Date(Date.UTC(year, 11, 31));
      const lastWeek = getISOWeek(lastDayOfPrevYear);
      return `${year}-W${String(lastWeek).padStart(2, "0")}`;
    }

    return `${year}-W${String(week - 1).padStart(2, "0")}`;
  }

  const monthMatch = /^(\d{4})-(\d{2})$/.exec(value);
  if (monthMatch) {
    let year = parseInt(monthMatch[1], 10);
    let month = parseInt(monthMatch[2], 10);

    if (month === 1) {
      year -= 1;
      month = 12;
    } else {
      month -= 1;
    }

    return `${year}-${String(month).padStart(2, "0")}`;
  }

  const yearMatch = /^(\d{4})$/.exec(value);
  if (yearMatch) {
    return `${parseInt(yearMatch[1], 10) - 1}`;
  }

  const date = new Date(value);
  if (!isNaN(date.getTime())) {
    date.setDate(date.getDate() - 1);
    return date.toISOString().split("T")[0];
  }

  throw new Error("Unsupported or invalid date format");
};
