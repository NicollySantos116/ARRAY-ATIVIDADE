// Convertendo preços de reais para dólares
const precosEmRais = [10, 20, 30,];
const precosEmDolares = precosEmRais.map(preco => preco * 5);
console.log(precosEmDolares);

//Convertendo temperaturas de Celsius para Fahrenheit

const temperaturaEmCelsius = [0, 20, 30, 40];
const temperaturaEmFahrenheit = temperaturaEmCelsius.map(temp => (temp * 9/5) + 32);
console.log(temperaturaEmFahrenheit);

// Convertendo nomes para maiúsculas
const nomes = ['Nicolly', 'Rebeca', 'Yasmin'];
const nomesEmMaiusculas = nomes.map(nome => nome.toUpperCase());
console.log(nomesEmMaiusculas);
