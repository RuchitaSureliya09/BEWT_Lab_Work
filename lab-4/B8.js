const os = require("os");
const info = os.userInfo();

console.log("Name : ", info.username);
console.log("Directory : ", info.homedir);
console.log("Shell : ", info.shell);
console.log("UID : ", info.uid);
console.log("GID : ", info.gid);
