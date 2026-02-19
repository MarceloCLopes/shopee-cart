import {createItem} from "./services/item.js";
import {addItem, calculateTotal, deleteItem, displayCart} from "./services/cart.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

const item1 = await createItem("mouse", 20.99, 1);
const item2 = await createItem("teclado", 39.99, 3);

await addItem(myCart, item1);
await addItem(myCart, item2);
await displayCart(myCart);

//await deleteItem(myCart, item2.name);
//await deleteItem(myCart, item1.name);

await calculateTotal(myCart);