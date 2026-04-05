const express = require("express");
const app = express();
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");

app.use(cookieParser());
app.get("/", (req, res) => {
  res.cookie("name", "ayush");
  res.send("done");
});
app.get("/bycr", (req, res) => {
  bcrypt.genSalt(10, function (err, salt) {
    bcrypt.hash("ayushgoyal", salt, function (err, hash) {
      console.log(hash);
    });
  });
});
app.get("/dec", (req, res) => {
  bcrypt.compare(
    "ayushgoyal",
    "$2b$10$8NzAmvd16zBydoCUrKPSTeYmspwCGhkrLNM97qPIogPXMf30i6ejS",
    function (err, result) {
      console.log(result);
    }
  );
});

app.get("/read", (req, res) => {
  res.send("hi");
  console.log(req.cookies);
});

app.listen(3000);

// $2b$10$8NzAmvd16zBydoCUrKPSTeYmspwCGhkrLNM97qPIogPXMf30i6ejS
