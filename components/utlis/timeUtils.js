export const formatTimeAgo = (isoString) => {
  const now = new Date();
  const past = new Date(isoString);
  const seconds = Math.floor((now - past) / 1000);

  // Calculate time difference
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  // Handle "Yesterday" case
  if (days === 1) return "Yesterday";

  if (seconds < 60) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}hr ago`;
  if (days < 30) return `${days}d ago`;

  // For older dates
  if (now.getFullYear() === past.getFullYear()) {
    return past.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  return past.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
