//express js framework
//introduction to express js
//express js is a npm package
//framework
//express js manages everything from recieving the request and giving the response

//setting up basic express application
//Routing
//middleware
//request and response handling
//error handling

const express = require("express");
const app = express();

app.use(function (req, res, next) {
  console.log("middleware working");
  next();
});



app.use(function (req, res, next) {
  console.log("another middleware in the function");
  next();
});

//creating routes

app.get("/", function (req, res) {
  res.send("hello world");
});

app.get("/profile", function(req,res){
  return next(new Error("something really is galat"))
})
//errorhandling in express

app.use(function (err, req, res, next) {
  console.log(err.stack);
  res.status(500).send("something broke");
});


//request response handling
//frontend -> backend -> frontend
//phele we hit the url then backend server uske baad response is sent back to frontend again



app.listen(3000);
