import {createItem} from "./services/item.js";
import {addItem, calculateTotal} from "./services/cart.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

const item1 = await createItem("mouse", 20.99, 1);
const item2 = await createItem("teclado", 39.99, 3);

await addItem(myCart, item1);
await addItem(myWhishList, item2);

console.log("Shopee Cart TOTAL IS: ")
await calculateTotal(myCart);