export const calendarThemeIds = ["daylight", "rose", "coastal"] as const;
export type CalendarTheme = (typeof calendarThemeIds)[number];
export const calendarThemes: {
  id: CalendarTheme;
  name: string;
  description: string;
  canvas: string;
}[] = [
  {
    id: "daylight",
    name: "Daylight",
    description: "Cream & sage",
    canvas: "#f8f5ef",
  },
  {
    id: "rose",
    name: "Rose Garden",
    description: "Ivory & blush",
    canvas: "#fcf4f3",
  },
  {
    id: "coastal",
    name: "Coastal",
    description: "Mist & ocean",
    canvas: "#f1f6fa",
  },
];
