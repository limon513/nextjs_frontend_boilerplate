export const quearyUrlGenerator = (payloadUrl, queryParams) => {
  let url = payloadUrl;
  if (queryParams && queryParams.length > 0) {
    const encodedParams = queryParams
      .map((obj) => {
        return Object.keys(obj)
          .filter(
            (key) =>
              obj[key] !== undefined && obj[key] !== null && obj[key] !== ""
          )
          .map(
            (key) =>
              `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`
          )
          .join("&");
      })
      .filter((str) => str.length > 0)
      .join("&");

    if (encodedParams) {
      url += `?${encodedParams}`;
    }
  }
  return url;
};
