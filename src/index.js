import {createItem} from "./services/item.js";

const cart = [];

console.log("Bem-vindo à sua loja da Shopee!");

const item1 = await createItem("mouse", 20.99, 1);
const item2 = await createItem("teclado", 39.99, 3);

console.log(item2.subtotal());