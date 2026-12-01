
import { useTheme } from "../../context/ThemeContext";

function ThemeToggle({ mobile = false }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? "Switch to light mode" : "Switch to dark mode"
      }
      title={
        isDark ? "Switch to light mode" : "Switch to dark mode"
      }
      className={`box-border flex shrink-0 items-center justify-center rounded-xl border-0 bg-transparent p-0 leading-none shadow-none outline-none transition-all duration-200 hover:bg-transparent focus:ring-0 active:scale-95 ${
        mobile
          ? "!h-11 !w-11 !min-h-11 !min-w-11 text-xl"
          : "h-10 w-10 text-xl"
      }`}
    >
      <span aria-hidden="true">
        {isDark ? "☀️" : "🌙"}
      </span>
    </button>
  );
}

export default ThemeToggle;
