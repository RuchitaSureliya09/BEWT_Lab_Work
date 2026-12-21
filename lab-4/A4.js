const path = require("path");

function valid(checkpath) {
  if (path.isAbsolute(checkpath)) console.log(`${checkpath} is Absolute.`);
  else console.log(`${checkpath} is Relative.`);
}

valid("c://users/arjun");
valid("/users/arjun");
valid("users/arjun");
