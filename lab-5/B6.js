// 6.	Create an EventEmitter instance, Register an event "greet" and print a message when triggered. Fire that event manually using .emit().

const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("greet", (name = "Guest") => {
  console.log(`Hellooo! ${name}`);
});

emitter.emit("greet");
emitter.emit("greet", "Ruchita");
