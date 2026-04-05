import express from "express"; //async module import

const app = express();

app.get("/", (req, res) => {
  res.send("Server is ready");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Why do programmers prefer dark mode?",
      content: "Because light attracts bugs!",
    },
    {
      id: 2,
      title: "What's a computer's favorite snack?",
      content: "Microchips!",
    },
    {
      id: 3,
      title: "What did the JSON say to the JavaScript?",
      content: "Parse me if you can!",
    },
    {
      id: 4,
      title: "Why do JavaScript developers need glasses?",
      content: "Because they don't C#!",
    },
    {
      id: 5,
      title: "What's a developer's favorite tea?",
      content: "URL Grey!",
    },
  ];

  res.send(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`serve at http://localhost:${port}`);
});
