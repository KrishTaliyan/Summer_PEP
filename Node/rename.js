const fs = require("fs");

fs.rename("hello.txt", "newfile.txt", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File Renamed");
  }
});