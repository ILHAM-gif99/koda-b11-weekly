import { dashboard, input } from "../index.js";
import { cartItems, historyItems } from "../item/item.js";
import { menu } from "./main.js";
import { clearScreen } from "../index.js";

export async function cart() {
  console.log("  ==========  CART  ==========");
  console.log("");
  const cartNew = cartItems;
  if (cartNew.length === 0) {
    console.log("  ==== CART IS EMPTY === ");
    console.log(" ");
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │  1. Order            │");
    console.log(" │  2. Dashboard        │");
    console.log("  ====================== ");
    const answer = await input("Your choice: ");
    clearScreen();
    const choice = Number(answer);
    if (choice == 1) {
      await menu();
    } else if (answer == 2) {
      await dashboard();
    } else {
      console.log("No option. Enter a valid choice!");
      await cart();
      return;
    }
    return;
  }
  cartNew.forEach(({ order, jumlah, subtotal }) => {
    console.log("  ============================");
    console.log("           ORDER LIST         ");
    console.log("  ----------------------------");
    console.log("  Nama :" + order.name);
    console.log("  Price :" + order.price);
    console.log("  Quantity :" + jumlah);
    console.log("  Subtotal :" + subtotal);
    console.log("  ============================ ");
  });
  await afterCart(cartItems, historyItems);
}

export async function afterCart() {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Order again      │");
  console.log(" │  3. Checkout         │");
  console.log("  ====================== ");

  const answer = await input("Your choice: ");
  clearScreen();
  const choice = Number(answer);

  if (choice == 1) {
    clearScreen();
    await dashboard();
  } else if (choice == 2) {
    clearScreen();
    await menu();
  } else if (choice == 3) {
    clearScreen();
    await checkOut();
  } else {
    console.log("No option. Enter a valid choice!");
    await afterCart();
    return;
  }
  return;
}

async function checkOut() {
  try {
    const cartNew = cartItems;

    if (cartNew.length === 0) {
      throw new Error("The cart is still empty!");
    }

    const totalPembayaran = cartNew.reduce((total, item) => {
      return total + item.subtotal;
    }, 0);
    const transaksi = {
      date: new Date(),
      order: [...cartNew],
      amount: totalPembayaran,
      status: "Not paid yet",
    };
    historyItems.push(transaksi);
    cartItems.length = 0;
    console.log(" =======================");
    console.log("|   Checkout Succes     |");
    console.log(" =======================");
    await dashboard();
  } catch (error) {
    console.log("Checkout failed: ", error.message);
  }
}
