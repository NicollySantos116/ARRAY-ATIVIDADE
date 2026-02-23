// 1.forEach

const nomes = ["Ana", "Carlos", "Bruna", "Diego"];

nomes.forEach((nome) => {
  console.log("Nome:" + nome);
});


// 2.forEach

const numeros = [2, 4, 6, 8];

numeros.forEach((numero) => {
  console.log("numero dobrado:" + numero * 2);
});

// 3. map

const numbers = [1, 2, 3, 4, 5];

 const numbersAoQuadrado = numbers.map(number => number ** 2);

 console.log(numbersAoQuadrado);

 //4. map

 const alunos = ["João", "Maria", "Pedro"];

 const alunosFormatados = alunos.map( aluno => ({
    nome: aluno,
    ativo: true
 }))

 console.log(alunosFormatados);
 

 //5. filter

 const numeros2 = [10, 15, 20, 25, 30];

 const numerosMaioresQ20 = numeros2.filter(numeros2 => numeros2 >= 20)
 
 console.log(numerosMaioresQ20);
 

 // 6. filter

const tarefas = [
{ id: 1, titulo: "Estudar JS", concluida: true },
{ id: 2, titulo: "Praticar React", concluida: false },
{ id: 3, titulo: "Fazer exercícios", concluida: true }
];

const tarefasConcluidas = tarefas.filter(tarefa => tarefa.concluida === true)

console.log(tarefasConcluidas);


//7. reduce

const valores = [10, 20, 30, 40];

const totalValores = valores.reduce((total, valor) => {
return total + (valor);
}, 0)

console.log(totalValores);


// 8. reduce

const frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

const contadorFrutas = frutas.reduce((contador, fruta) => { contador[fruta] = (contador[fruta] || 0) + 1;
return contador;
}, {})

console.log(contadorFrutas);


// 9. filter+map

const produtos = [
{ nome: "Notebook", preco: 3500 },
{ nome: "Mouse", preco: 80 },
{ nome: "Teclado", preco: 150 }
];

const produtosMaisCaros = produtos.filter(produto => produto.preco >= 100).map(produto => produto.nome)


console.log(produtosMaisCaros);


/*
🔟 Desafio React Mentality — Qual método escolher?

a) Mostrar uma lista na tela
Método ideal: map()
Por quê? Porque ele percorre o array e gera um novo array transformado.
No React, normalmente transformamos cada item em um componente.
Ideia principal: Converter dados em elementos visuais.

b) Calcular o valor total de um carrinho
Método ideal: reduce()
Por quê? Porque ele junta todos os valores em um único resultado final.
É perfeito para somar preços ou calcular totais.
Ideia principal: Consolidar vários dados em um só.

c) Mostrar apenas itens ativos
Método ideal: filter()
Por quê? Porque ele retorna apenas os itens que passam em uma condição.
Serve para "limpar" ou "selecionar" dados específicos.
Ideia principal: Filtrar o que interessa.

d) Executar um console.log para cada item
Método ideal: forEach()
Por quê? Porque ele apenas percorre o array executando uma ação.
Não cria novo array nem retorna valor.
Ideia principal: Executar uma ação sem transformação.
*/