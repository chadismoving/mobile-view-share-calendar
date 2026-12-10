import { useLayoutEffect } from "react";
import { calendarThemes, type CalendarTheme } from "../../shared/themes";

export function useCalendarTheme(theme: CalendarTheme = "daylight") {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const previous = root.dataset.theme;
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    const previousColor = meta?.content;
    root.dataset.theme = theme;
    if (meta)
      meta.content = calendarThemes.find((item) => item.id === theme)!.canvas;
    return () => {
      if (previous) root.dataset.theme = previous;
      else delete root.dataset.theme;
      if (meta && previousColor) meta.content = previousColor;
    };
  }, [theme]);
}
