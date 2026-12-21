const os = require("os");
const cores = os.cpus();

console.log("Total CPU cores : ", cores.length);

cores.forEach((core) => {
  console.log(`Core ${index + 1} Model: ${core.model}`);
});

console.log("Network Interfaces:", os.networkInterfaces());
