import moment from "moment";
// import "moment/locale/bn";
export function dateTimeConvert(timestamp, locale = "en") {
  if (!timestamp) return "N/A";

  moment.locale(locale);

  const date = moment(timestamp).format("DD MMM YYYY");
  const time = moment(timestamp).format("hh:mm a");
  const timeAgo = moment(timestamp).fromNow();

  return { date, time, timeAgo };
}
