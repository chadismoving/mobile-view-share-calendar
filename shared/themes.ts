export const colorThemeIds = ["daylight", "rose", "coastal"] as const;
export type ColorTheme = (typeof colorThemeIds)[number];
export const calendarThemeIds = [
  ...colorThemeIds,
  "editorial",
  "notebook",
  "poster",
] as const;
export type CalendarTheme = (typeof calendarThemeIds)[number];
export type CalendarLayout = "classic" | "editorial" | "notebook" | "poster";
export const calendarThemes: {
  id: CalendarTheme;
  name: string;
  description: string;
  canvas: string;
  palette: ColorTheme;
  layout: CalendarLayout;
}[] = [
  {
    id: "daylight",
    name: "Daylight",
    description: "Cream & sage",
    canvas: "#f8f5ef",
    palette: "daylight",
    layout: "classic",
  },
  {
    id: "rose",
    name: "Rose Garden",
    description: "Ivory & blush",
    canvas: "#fcf4f3",
    palette: "rose",
    layout: "classic",
  },
  {
    id: "coastal",
    name: "Coastal",
    description: "Mist & ocean",
    canvas: "#f1f6fa",
    palette: "coastal",
    layout: "classic",
  },
  {
    id: "editorial",
    name: "Editorial",
    description: "Type & fine rules",
    canvas: "#f9f8f5",
    palette: "daylight",
    layout: "editorial",
  },
  {
    id: "notebook",
    name: "Field Notes",
    description: "Ruled paper & tape",
    canvas: "#eee8dc",
    palette: "daylight",
    layout: "notebook",
  },
  {
    id: "poster",
    name: "Playbill",
    description: "Big type & bold cards",
    canvas: "#f4f1e8",
    palette: "coastal",
    layout: "poster",
  },
];
export const calendarTheme = (id: CalendarTheme) =>
  calendarThemes.find((theme) => theme.id === id)!;
