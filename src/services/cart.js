// Quais ações meu carrinho pode fazer

//✅ Adicionar item do carrinho
export async function addItem(userCart, item){
    userCart.push(item);
}

//✅ calcular o total
export async function calculateTotal(userCart){
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(result);
}

// Deletar item do carrinho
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

// Remover um item - diminui um item
export async function removeItem(userCart, index){

}

