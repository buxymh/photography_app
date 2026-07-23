import { useState } from "react";

import SettingSection from "../SettingSection";

import {
  getTheme,
  setThemePreference,
} from "../../utils/theme";

const themes = [
  {
    value: "system",
    title: "System",
    description: "Follow your operating system appearance.",
  },
  {
    value: "light",
    title: "Light",
    description: "Always use the light theme.",
  },
  {
    value: "dark",
    title: "Dark",
    description: "Always use the dark theme.",
  },
];

export default function AppearanceSection() {
  const [theme, setTheme] = useState(getTheme());

  function handleThemeChange(value) {
    setTheme(value);
    setThemePreference(value);
  }

  return (
    <SettingSection
      id="appearance"
      title="Appearance"
      description="Customize how the application looks on this device."
    >
      <div className="space-y-4">
        {themes.map((option) => {
          const selected = theme === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleThemeChange(option.value)}
              className={`
                w-full
                rounded-2xl
                border
                p-5
                text-left
                transition-all
                duration-200
                hover:border-primary
                hover:bg-surface
                ${
                  selected
                    ? "border-primary bg-primary/5"
                    : "border-line bg-card"
                }
              `}
            >
              <div className="flex items-center justify-between">

                <div>

                  <h3 className="text-base font-semibold text-ink">
                    {option.title}
                  </h3>

                  <p className="mt-1 text-sm text-muted">
                    {option.description}
                  </p>

                </div>

                <div
                  className={`
                    flex
                    h-6
                    w-6
                    items-center
                    justify-center
                    rounded-full
                    border-2
                    transition-all
                    ${
                      selected
                        ? "border-primary"
                        : "border-line"
                    }
                  `}
                >
                  {selected && (
                    <div className="h-3 w-3 rounded-full bg-primary" />
                  )}
                </div>

              </div>
            </button>
          );
        })}
      </div>
    </SettingSection>
  );
}