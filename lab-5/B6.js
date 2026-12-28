const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("greet", (name = "Guest") => {
  console.log(`Hellooo! ${name}`);
});

emitter.emit("greet");
emitter.emit("greet", "Ruchita");
