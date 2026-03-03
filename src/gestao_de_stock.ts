import PromptSync = require("prompt-sync");

const prompt = PromptSync();

let stock: string[] = [];

let op: number;

console.log("-------------------- GESTOR DE STOCK ----------------\n");

do {
    op = Number(prompt(
        "\nQual operação deseja executar?\n" +
        "[1] Adicionar Item\n" +
        "[2] Listar Itens\n" +
        "[3] Remover Item\n" +
        "[0] Sair\n> "
    ));

    switch (op) {

        case 1:
            const item: string = prompt("Digite o nome do item a ser adicionado: ");
            stock.push(item);
            console.log(`Item "${item}" adicionado ao estoque.`);
            break;

        case 2:
            if (stock.length == 0) {
                console.log("O estoque está vazio.");
            } else {
                console.log("Itens em estoque:");
                stock.forEach((produto, index) => {
                    console.log(`${index + 1}. ${produto}`);
                });
            }
            break;

        case 3:
            const itemRemocao: string = prompt("Digite o nome do item a ser removido: ");
            const index = stock.indexOf(itemRemocao);

            if (index !== -1) {
                stock.splice(index, 1);
                console.log(`Item "${itemRemocao}" removido do estoque.`);
            } else {
                console.log(`Item "${itemRemocao}" não encontrado no estoque.`);
            }
            break;

        case 0:
            break;

        default:
            console.log("Opção inválida.");
    }

} while (op !== 0);