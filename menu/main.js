import { input } from "../index.js";
import { getItems, cartItems } from "../item/item.js";
import { cart } from "./cart.js";
import { dashboard } from "../index.js";
import { clearScreen } from "../index.js";

export async function menu() {
  console.log(" ========================================");
  console.log("                  MENU                   ");
  console.log(" ----------------------------------------");
  const listMenu = await getItems();
  for (let i = 0; i < listMenu.length; i++) {
    console.log("  " + listMenu[i].category);
  }
  console.log(" ========================================");
  const answer = await input("Pilih menu: ");
  clearScreen();
  const choice = Number(answer);
  if (!Number.isInteger(choice) || choice < 1 || choice > listMenu.length) {
    console.log("Kategori tidak ada");
    menu();
    return;
  }

  const menuChoice = listMenu[choice - 1];
  console.log(" ========================================");
  console.log("               CHOICE MENU               ");
  console.log(" ----------------------------------------");
  let i = 0;
  while (i < menuChoice.menu.length) {
    console.log(
      "  " +
        menuChoice.menu[i].name +
        " --- " +
        "Rp. " +
        menuChoice.menu[i].price,
    );
    i++;
  }

  console.log(" ========================================");

  const pilihan = Number(await input("Your choice: "));
  const pilihMenu = menuChoice.menu[pilihan - 1];
  if (
    !Number.isInteger(pilihan) ||
    pilihan < 1 ||
    pilihan > menuChoice.menu.length
  ) {
    console.log("No menu");
    await menu();
    return;
  }
  const qty = Number(await input("Enter the quantity: "));
  console.log(" ========================================");

  if (!Number.isInteger(qty) || qty < 1) {
    console.log("Enter at least 1");
    return;
  }
  clearScreen();

  const cariMenu = cartItems.find((item) => item.order.name === pilihMenu.name);

  if (cariMenu) {
    cariMenu.jumlah += qty;
    cariMenu.subtotal = cariMenu.jumlah * pilihMenu.price;
  } else {
    const orders = {
      order: pilihMenu,
      jumlah: qty,
      subtotal: pilihMenu.price * qty,
    };
    cartItems.push(orders);
  }

  console.log("Your order has been added to the cart");
  await afterOrder();
}

async function afterOrder() {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Cart             │");
  console.log(" │  3. Order again      │");
  console.log("  ====================== ");

  const answer = await input("Your choice: ");
  clearScreen();
  const choice = Number(answer);
  switch (choice) {
    case 1:
      return await dashboard();
    case 2:
      return await cart();
    case 3:
      return await menu();
    default:
      console.log("Option not available!");
      return await afterOrder();
  }
}
