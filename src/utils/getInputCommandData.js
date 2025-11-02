export const getInputCommandData = (data) => data.split(" ")[1] ?? null;
export const getTwoInputCommandData = (data) =>
  data.split(" ").slice(1) ?? null;
