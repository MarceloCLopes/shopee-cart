import {createItem} from "./services/item.js";
import {addItem, calculateTotal, deleteItem, displayCart, removeItem} from "./services/cart.js";

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Shopee Cart!");

// criando dois items
const item1 = await createItem("mouse", 20.99, 1);
const item2 = await createItem("teclado", 39.99, 3);

// Adicionando os itens ao carrinho
await addItem(myCart, item1);
await addItem(myCart, item2);

await removeItem(myCart, item1);
await removeItem(myCart, item2);

// listando os itens do carrinho
await displayCart(myCart);

// excluindo um item do carrinho
//await deleteItem(myCart, item2.name);
//await deleteItem(myCart, item1.name);

await calculateTotal(myCart);