import PromptSync = require("prompt-sync");

const prompt = PromptSync();

let stock: string[] = [''];

console.log("--------------------GESTOR DE STOCK----------------\n\n")

const op: number = Number (prompt("Qual operação deseja executar? \n [1] Adicionar Item \n [2] Listar Itens \n [3] Remover Item \n [0] Sair"));
do{
switch (op) {
    case 1:
        
        break;

    default:
        break;
}
}while(op!=0)