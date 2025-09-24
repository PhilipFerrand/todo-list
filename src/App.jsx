// HOOKS
import { nanoid } from "nanoid";
import { useState } from "react";
// COMPONENTS

import ListItem from "./components/ListItem";

// IMAGES
import bgDark from "./assets/images/bg-desktop-dark.jpg";
import moonDarkMode from "./assets/images/icon-moon.svg";
import sunLightMode from "./assets/images/icon-sun.svg";

import "./App.css";

function App() {
  const [lightMode, setLightMode] = useState(false);

  const [data, setData] = useState([
    { id: nanoid(8), content: "Sortir le chien" },
    { id: nanoid(8), content: "Apprendre Vue.js" },
    { id: nanoid(8), content: "Ne jamais abandoner !" },
    { id: nanoid(8), content: "Lire pendant 1 heure" },
    { id: nanoid(8), content: "Completer la Todo App on Frontend mentor" },
  ]);

  const handleMode = () => {
    setLightMode(!lightMode);
  };

  const deleteItem = (id) => {
    setData(data.filter((item) => item.id !== id));
  };
  return (
    <div>
      <header>
        <img src={bgDark} alt="Dark background" />
      </header>

      <form className="max-w-md m-auto -translate-y-36">
        <div className="flex justify-between items-center mb-9">
          <h1 className="text-white text-4xl">TODO</h1>
          <button onClick={handleMode} type="button">
            <img src={lightMode ? moonDarkMode : sunLightMode} alt={lightMode ? "Dark Mode" : "Light Mode"} />
          </button>
        </div>

        <div className="flex items-center bg-slate-800 p-3 ">
          <input
            className="w-full outline-none border-none rounded-md bg-slate-800 ml-3  text-white"
            type="text"
            placeholder="Create a new todo..."
          />
        </div>

        <ul className="mt-3">
          {data.map((item) => (
            <ListItem key={item.id} itemValue={item.content} deleteFunction={() => deleteItem(item.id)} />
          ))}
        </ul>
      </form>

    </div>
  );
}

export default App;
