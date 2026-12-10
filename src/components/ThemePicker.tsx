import { Check } from "lucide-react";
import { calendarThemes, type CalendarTheme } from "../../shared/themes";

export function ThemePicker({
  value,
  onChange,
}: {
  value: CalendarTheme;
  onChange: (theme: CalendarTheme) => void;
}) {
  return (
    <fieldset className="theme-picker">
      <legend>Calendar theme</legend>
      {["classic", "design"].map((group) => (
        <div className="theme-group" key={group}>
          <p className="theme-group-label">
            {group === "classic" ? "Color moods" : "Design styles"}
          </p>
          <div className="theme-options">
            {calendarThemes
              .filter((theme) =>
                group === "classic"
                  ? theme.layout === "classic"
                  : theme.layout !== "classic",
              )
              .map((theme) => (
                <label
                  className="theme-choice"
                  data-theme={theme.id}
                  key={theme.id}
                >
                  <input
                    type="radio"
                    name="calendar-theme"
                    value={theme.id}
                    checked={value === theme.id}
                    onChange={() => onChange(theme.id)}
                  />
                  <span className="theme-choice-body">
                    <span className="theme-miniature" aria-hidden="true">
                      {theme.layout !== "classic" && (
                        <span className="theme-mini-type">Aa</span>
                      )}
                      <span className="theme-mini-title" />
                      <span className="theme-mini-line" />
                      <span className="theme-mini-card color-sage">
                        <i />
                        <i />
                      </span>
                      <span className="theme-mini-card color-peach">
                        <i />
                        <i />
                      </span>
                      <span className="theme-selected">
                        <Check size={12} />
                      </span>
                    </span>
                    <strong>{theme.name}</strong>
                    <span className="theme-choice-description">
                      {theme.description}
                    </span>
                  </span>
                </label>
              ))}
          </div>
        </div>
      ))}
    </fieldset>
  );
}
