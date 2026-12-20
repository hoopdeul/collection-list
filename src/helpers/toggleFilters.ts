export const toggleInArray = <T>(arr: T[], value: T): T[] =>
  arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

export const toggleRange = <T>(arr: T[], values: T[]): T[] => {
  const allSelected = values.every((v) => arr.includes(v));
  return allSelected ? arr.filter((v) => !values.includes(v)) : [...arr, ...values];
};

export const toggleSingle = <T>(current: T | null, value: T): T | null => (current === value ? null : value);
