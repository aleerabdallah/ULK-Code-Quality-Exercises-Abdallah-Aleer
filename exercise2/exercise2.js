// function greet(name) {
//   if (name) {
//     return "Hello, " + name + "!";
//   } else {
//     return "Hello!";
//   }
// }

function greet(name) {
  if (typeof name === "string") return "Hello, " + name + "!";

  return "Hello!";
}
