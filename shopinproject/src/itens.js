// export serve para exportar uma funçao em outros arquivos
//  async serve para esperar a funçao terminar para dai sim executar outra funçao

// leia propriedades como atributos igual em java
// o sub total e uma funçao dentro da funçao createItem
// igual em java o subtotal seria chamado de metodo
// com a funçao createItem posso criar varios objetos
// passando as caracteristicas desse objeto como 
// nome, preco, quantidade.


export async function createItem({nome, preco, quantidade}) {
    return {
        nome,
        preco,
        quantidade
        subtotal: () => preco * quantidade 
    }
}