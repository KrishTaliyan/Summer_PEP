const fs = require("fs");

fs.readFile("hello.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Error AA gya", err);
  } else {
    console.log("Congrats", data);
  }
});