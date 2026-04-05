//Node js Basics
//Introduction to node
//Installation and npm
//working with modules
//file system operations
//understanding http module

//created package.json using npm init -y

const fs = require("fs");

//this is what we are gonna look at in fs module right now
//  writefile
//  appendFile
//  copyFile
//  rename
//  unlink

fs.writeFile("hey.txt", "hey how are you doing", function (err) {
  if (err) console.log(err);
  else console.log("everything is fine");
});

setTimeout(() => {
  fs.appendFile("hey.txt", ", I am good man how are you?", function (err) {
    if (err) console.log(err);
    else console.log("all set");
  });
}, 3000);

setTimeout(() => {
  fs.rename("hey.txt", "hello.txt", function (err) {
    if (err) console.log(err);
    else console.log("error free");
  });
}, 5000);

fs.copyFile("hey.txt", "../cpyfile/", function (err) {
  if (err) console.log(err.message);
  else console.log("copied successfully");
});


fs.unlink("hello.txt", function(err){
    if(err) console.log(err);
    else console.log("unlinked")
})

// fs.rm and fs.rmdir it is used to remove a directory 



