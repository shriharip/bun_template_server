import figlet from "figlet";
import standard from "figlet/importable-fonts/Standard.js";

figlet.parseFont("Standard", standard);

document.getElementById("figlet")!.textContent = figlet.textSync("Hello!", {
  font: "Standard",
});
