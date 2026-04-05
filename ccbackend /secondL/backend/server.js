import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("Server is ready");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Why don't scientists trust atoms?",
      content: "Because they make up everything.",
    },
    {
      id: 2,
      title: "Why don't eggs tell jokes?",
      content: "They'd crack each other up.",
    },
    {
      id: 3,
      title: "Why did the tomato turn red?",
      content: "Because it saw the salad dressing!",
    },
    { id: 4, title: "What do you call a fake noodle?", content: "An impasta." },
    {
      id: 5,
      title: "Why did the scarecrow win an award?",
      content: "Because he was outstanding in his field.",
    },
  ];
  res.send(jokes)
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Serve at http://localhost:${port}`);
});
