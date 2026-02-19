// Quais ações meu carrinho pode fazer

//✅ Adicionar item do carrinho
export async function addItem(userCart, item){
    userCart.push(item);
}

// calcular o total
export async function calculateTotal(userCart){
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(result);
}

// Deletar item do carrinho
export async function deleteItem(userCart, name){

}

// Remover um item - diminui um item
export async function removeItem(userCart, index){

}

