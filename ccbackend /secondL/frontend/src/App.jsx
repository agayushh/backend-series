import { useState } from "react";
import "./App.css";
import axios from "axios";
import { useEffect } from "react";

function App() {
  const [jokes, setJokes] = useState([]);
  useEffect(() => {
    axios
      .get("/api/jokes")
      .then((response) => {
        setJokes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <h1>Joke hub</h1>
      <p>Jokes {jokes.length}</p>
      <div>
        {jokes.map((joke, id) => {
          <div key={id}>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>;
        })}
      </div>
    </div>
  );
}

export default App;
