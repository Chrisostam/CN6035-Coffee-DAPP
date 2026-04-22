function formatTimestamp(timestamp) {
  // Convert BigNumber to number and from seconds to milliseconds
  const dateValue = Number(timestamp) * 1000;
  const eventDate = new Date(dateValue);
  const options = {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  };
  return eventDate.toLocaleString("en-US", options);
}

export default formatTimestamp;