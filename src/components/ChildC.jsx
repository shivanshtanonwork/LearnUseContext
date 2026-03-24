import React, { useContext } from "react";
import { ThemeContext } from "../App";
import { UserContext } from "../App";

const ChildC = () => {
  const user = useContext(UserContext);

  const { theme, setTheme } = useContext(ThemeContext);
  function handleClick() {
    theme == "light" ? setTheme("dark") : setTheme("light");
  }
  return (
    <>
      {theme}
      <button onClick={handleClick}>Change Theme</button>
      data : {user.name}
    </>
  );
};

export default ChildC;
