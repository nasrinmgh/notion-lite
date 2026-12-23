import { useEffect } from "react";
import { AppLayout } from "./components/layout/AppLayout";
import { useLocalStorage } from "./hooks/useLocalStorage";

export const App = () => {
  const [isLightMode, setIsLightMode] = useLocalStorage(
    "notion-lite-theme",
    true,
    (stored) => (typeof stored === "boolean" ? stored : true),
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", isLightMode ? "light" : "dark");
  }, [isLightMode]);

  return (
    <AppLayout isLightMode={isLightMode} setIsLightMode={setIsLightMode} />
  );
};

export default App;
