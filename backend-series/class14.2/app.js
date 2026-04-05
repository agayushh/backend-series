const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");


app.use(cookieParser());

app.get("/", (req, res) => {
  const token = jwt.sign({ email: "ayush@gmail.com" }, "secret");
  res.cookie("token", token);
  console.log(token);
  res.send("done");
});

app.get("/readd", (req, res) => {
  let data = jwt.verify(req.cookies.token, "secret");
  console.log(data);
});

app.listen(3000);
