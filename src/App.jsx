import { createContext, useState } from "react";
import "./App.css";
import ChildA from "./components/ChildA";

// create context
export const UserContext = createContext();
export const ThemeContext = createContext();

function App() {
  const [user, setUser] = useState({ name: "Shivansh" });
  const [theme, setTheme] = useState("light");
  return (
    <>
      <UserContext.Provider value={user}>
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <div
            id="container"
            style={{ backgroundColor: theme === "light" ? "red" : "black" }}
          >
            <ChildA />
          </div>
        </ThemeContext.Provider>
      </UserContext.Provider>
    </>
  );
}

export default App;
