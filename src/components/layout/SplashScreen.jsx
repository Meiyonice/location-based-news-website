import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { selectDarkMode } from "../../store/slices/appSlice";
import logo from "../../assets/logo.png";

function SplashScreen({ loading }) {
  const darkMode = useSelector(selectDarkMode);
  const [state, setState] = useState("visible");

  useEffect(() => {
    if (!loading && state === "visible") {
      setState("fading");
      const timer = setTimeout(() => setState("hidden"), 600);
      return () => clearTimeout(timer);
    }
  }, [loading, state]);

  if (state === "hidden") return null;

  return (
    <div className={`app-splash${darkMode ? " dark" : ""}${state === "fading" ? " fade-out" : ""}`}>
      <div className="splash-content">
        <div className="splash-logo">
          <img src={logo} alt="NewsHub" className="splash-logo-img" />
        </div>
        <h1>NewsHub</h1>
        <p className="splash-tagline">Your window to the world</p>
        <div className="splash-bar">
          <div className="splash-bar-fill" />
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;
