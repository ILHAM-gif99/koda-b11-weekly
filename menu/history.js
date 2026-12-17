import { input } from "../index.js";
import { historyItems } from "../item/item.js";
import { dashboard } from "../index.js";
import { menu } from "./main.js";
import { clearScreen } from "../index.js";

export async function history() {
  console.log("  ==========   HISTORY   =========");
  const historyNew = historyItems;
  if (historyNew.length === 0) {
    console.log("  ======= HISTORY IS EMPTY =======");
    console.log(" ");
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │  1. Order            │");
    console.log(" │  2. Dashboard        │");
    console.log("  ====================== ");
    const answer = await input("Your choice: ");
    const choice = Number(answer);
    if (choice == 1) {
      clearScreen();
      await menu();
    } else if (choice == 2) {
      clearScreen();
      await dashboard();
    } else {
      console.log("Option not available");
      clearScreen();
      await history();
    }
  }
  historyNew.forEach((transaksi, index) => {
    console.log("  ================================");
    console.log(`         TRANSAKSI #${index + 1}        `);
    console.log("  ================================ ");

    transaksi.order.forEach(({ order, jumlah, subtotal }) => {
      console.log("   Name     : " + order.name);
      console.log("   Price    : Rp " + order.price);
      console.log("   Quantity : " + jumlah);
      console.log("   Subtotal : Rp " + subtotal);
      console.log("  --------------------------------");
    });
    console.log("   Amount   : Rp " + transaksi.amount);
    console.log("   Status   : " + transaksi.status);
    console.log("  ================================");
  });
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Order            │");
  console.log("  ====================== ");
  const answer = await input("Your choice: ");
  const ch = Number(answer);
  if (ch == "1") {
    clearScreen();
    await dashboard();
  } else if (ch == "2") {
    clearScreen();
    await menu();
  } else {
    console.log("No option. Enter a valid choice!");
    await history();
    return;
  }
}
