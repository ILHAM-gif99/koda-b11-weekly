import { cart } from "./menu/cart.js";
import { history } from "./menu/history.js";
import { menu } from "./menu/main.js";
import readline from "node:readline";

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export function input(pertanyaan) {
  return new Promise((resolve) => {
    rl.question(pertanyaan, (jawaban) => {
      resolve(jawaban);
    });
  });
}

export const clearScreen = () => {
  console.clear();
  process.stdout.write("\x1b[3J\x1b[2J\x1b[H");
};

export async function dashboard() {
  console.log(" ========================================");
  console.log("|               MAIN MENU                |");
  console.log(" ========================================");

  const dash = ["1. Order", "2. Cart", "3. History", "4. Exit"];

  dash.forEach((item) => {
    console.log("║  " + item.padEnd(38) + "║");
  });

  console.log(" ========================================");
  const choice = await input("Your choice: ");
  clearScreen();
  switch (choice) {
    case "1":
      await menu();
      break;
    case "2":
      await cart();
      break;
    case "3":
      await history();
      break;
    case "4":
      console.log("Thanks for visiting!");
      rl.close();
      return;
    default:
      console.log("Option not available!");
      await dashboard();
      break;
  }
}
dashboard();
