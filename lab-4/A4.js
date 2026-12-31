// 1.	Write a program that checks whether the given path is absolute or relative paths.

const path = require("path");

function valid(checkpath) {
  if (path.isAbsolute(checkpath)) console.log(`${checkpath} is Absolute.`);
  else console.log(`${checkpath} is Relative.`);
}

valid("c://users/arjun");
valid("/users/arjun");
valid("users/arjun");
