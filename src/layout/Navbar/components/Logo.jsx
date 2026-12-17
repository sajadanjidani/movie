import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";

// Assets
import darkLogo from "../../../assets/images/Logo-Dark.svg";
import lightLogo from "../../../assets/images/Logo-Light.svg";

export default function Logo() {
  const { darkMode } = useTheme();

  const logo = darkMode ? lightLogo : darkLogo;

  return (
    <Link to="/">
      <img
        src={logo}
        alt="Logo"
        className="w-24 h-24"
      />
    </Link>
  );
}