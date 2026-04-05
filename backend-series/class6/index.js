//setting up parsers for form

//setting up ejs for ejs pages
    // install ejs from npm
    // setup ejs as a view engine


// setting up public static files

// dynamic routing
//     dynamic routing
//     how to get data coming from fe at be Router
// sabse phele browser par jao
// url likho apna jo apko chahiye or enter dabado
// ab us url route ko create kariye
// res bhejiye kuch bhii
// ab usi url ko agar dynamic banana hai to realize karo konsa part dynamic hai aur us part ke aage route mein : laga do


const express = require("express");
const app = express();
const path = require('path')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')))

app.set("view engine", "ejs")


app.get("/", function (req, res) {
  res.render("index");
});

app.get("/profiles/:username", (req, res)=>{
    res.send(`welcome, ${req.params.username}`)
    console.log(req.params)
    res.send("this is working")
})



app.listen(3000, function(){
    console.log("its running")
})