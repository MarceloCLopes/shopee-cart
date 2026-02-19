// Quais ações meu carrinho pode fazer

//✅ Adicionar item do carrinho
export async function addItem(userCart, item){
    userCart.push(item);
}

//✅ calcular o total
export async function calculateTotal(userCart){
    console.log("\nShopee Cart TOTAL IS: ")
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`🛒 Total: ${result.toFixed(2)}`);
}

//✅ Deletar item do carrinho
// Remover um item pelo nome não é o ideal, pois se tiver dois produtos com o mesmo nome,
// ambos serão deletados. O ideal seria usar um ID único para cada item.
// Foi usado desta forma apenas para fins de simplicidade e para
// demonstrar a funcionalidade de remoção de itens do carrinho.
export async function deleteItem(userCart, name){
     const index = userCart.findIndex((item) => item.name === name);

     if(index !== -1){
         userCart.splice(index, 1);
     }
}

//✅ Remover um item - diminui um item
export async function removeItem(userCart, item){
    //1. encontrar o índice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name);

    //2. caso não encontre o item
    if(indexFound === -1){
        console.log("Item not found in the cart.");
        return;
    }

    //3. item > 1 subtrair um item
    if (userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
        return;
    }

    //4. item = 1 deletar o item do carrinho
    if (userCart[indexFound].quantity === 1){
        userCart.splice(indexFound, 1);
        return;
    }
}

//✅ Exibir o carrinho - mostrar todos os itens do carrinho
export async function displayCart(userCart){
    console.log("\nShopee cart list:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} \t- \tR$ ${item.price} | ${item.quantity}x | Subtotal: ${item.subtotal()}`);
    });
}

