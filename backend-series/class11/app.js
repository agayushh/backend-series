const express = require("express");
const app = express();

const userModel = require("./usermodel");

app.get("/", (req, res) => {
  res.send("hi");
});

app.get("/create", async(req, res) => {
  //this create function is asynchronous code
  const createdUser = await userModel.create({
    user: "Ayush",
    email: "ayush@gmail.com",
    username: "agayush",
  });
  res.send(createdUser)
});

app.get("/update", async (req, res)=> {
    const updatedUser = await userModel.findOneAndUpdate(findOne, update, {new: true})
})

app.listen(3000);
