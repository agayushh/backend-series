import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  interface IJOKES {
    id: number;
    title: string;
    content: string;
  }

  const [jokes, setJokes] = useState<IJOKES[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/jokes");
        setJokes(response.data);
      } catch (e) {
        console.log(e);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>Hey, This is ayush</h1>
      <p>JOKES: {jokes.length}</p>
      {jokes.map((joke: IJOKES) => {
        return (
          <div key={joke.id}>
            <h3> {joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        );
      })}
    </div>
  );
}

export default App;
