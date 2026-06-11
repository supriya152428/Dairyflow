import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <AppContext.Provider
      value={{ darkMode, toggleTheme, selectedPlan, setSelectedPlan }}
    >
      <div className={darkMode ? "dark" : ""}>{children}</div>
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}