import figlet from "figlet";
import standard from "figlet/importable-fonts/Standard.js";

figlet.parseFont("Standard", standard);

const output = document.getElementById("figlet");
if (!output) {
  throw new Error("Missing #figlet element in index.html");
}

output.textContent = figlet.textSync("Hello!", {
  font: "Standard",
});
