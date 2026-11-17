import "./App.css";
import { useState } from "react";
import Button from "./components/Button.tsx";
import Backwards from "./components/Backwards.tsx";
import Button2 from "./components/Button2.tsx";
import Gif from "./components/Gif.tsx";
import Card from "./components/Card.tsx";
import List from "./components/List.tsx";
import Egg from "./components/Egg.tsx";
import Like from "./components/Like";

export default function App() {
  const [show, setShow] = useState(false);
  const [eggh, eggs] = useState(1);

  return (
    <>
      {Array.from({ length: eggh }).map((_, i) => (
        <Egg key={i} />
      ))}
      <Gif show={show} />
      <div id="container" className="container">
        <div>
          <div>
            <input
              type="range"
              min="1"
              max="5000"
              value={eggh}
              onChange={(e) => eggs(parseInt(e.target.value))}
            />
          </div>
        </div>
        <Button text="Counter" />
        <Backwards text="a" />
        <br />
        <Button2 text="button" onClick={() => setShow(true)} />
        <br />
        <Card pname="Donald Trump" occupation="Professionelle Orange" />
        <br />
        <List />
        <br />
        <Like name={"HTL Dornbirn"} subject1={"UFW"} subject2={"SWP"} subject3={"SOPK"} />
      </div>
    </>
  );
}
