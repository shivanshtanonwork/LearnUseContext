import { useState } from "react";
import "./App.css";
import Card from "./components/Card";

function App() {
  const [name, setName] = useState(" ");
  return (
    <>
      <Card name={name} setName={setName} />
      <p>Name ki value inside Parent component : {name}</p>
    </>
  );
}

export default App;
