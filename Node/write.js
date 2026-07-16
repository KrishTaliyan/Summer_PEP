const fs = require("fs");

fs.writeFile("hello.txt", "Hello Krish!", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File Written Successfully");
  }
});