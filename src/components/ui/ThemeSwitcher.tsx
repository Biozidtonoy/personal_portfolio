import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import type { ThemeMode } from "../../context/ThemeContext";

const options: Array<{
  value: ThemeMode;
  label: string;
  Icon: typeof Moon;
}> = [
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "light", label: "Light", Icon: Sun },
  { value: "system", label: "System", Icon: Monitor },
];

interface ThemeSwitcherProps {
  compact?: boolean;
  onSelect?: () => void;
}

export default function ThemeSwitcher({
  compact = false,
  onSelect,
}: ThemeSwitcherProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={`theme-switcher ${compact ? "theme-switcher-compact" : ""}`}
      role="radiogroup"
      aria-label="Color theme"
    >
      {options.map(({ value, label, Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`${label} theme`}
            title={`${label} theme`}
            className={`theme-option ${isActive ? "theme-option-active" : ""}`}
            onClick={() => {
              setTheme(value);
              onSelect?.();
            }}
          >
            <Icon size={14} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
