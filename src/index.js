import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const myCart = [];
const rl = createInterface({ input, output });
let option;

do {
    option = await rl.question(
        "Digite: \n1 para adicionar um item\n2 para remover um item\n3 para exibir o carrinho\n4 para calcular o total\n0 para sair: "
    );

    switch (option) {
        case "1":
            const name = await rl.question("Digite o nome do item: ");
            const price = Number.parseFloat(await rl.question("Digite o preço do item: "));
            const quantity = Number.parseInt(await rl.question("Digite a quantidade do item: "), 10);
            const newItem = await createItem(name, price, quantity);
            await cartService.addItem(myCart, newItem);
            console.log(`${name} adicionado ao carrinho!`);
            break;
        case "2":
            const itemNameToRemove = await rl.question("Digite o nome do item a ser removido: ");
            await cartService.removeItem(myCart, itemNameToRemove);
            break;
        case "3":
            await cartService.displaycart(myCart);
            break;
        case "4":
            await cartService.calculateTotal(myCart);
            break;
        case "0":
            console.log("Saindo...");
            break;
        default:
            console.log("Opção inválida, tente novamente.");
    }

} while (option !== "0");

rl.close();

