/*
Nesse desafio eu quero que você treine o if… else if… else. 
Para isso faça uma função chamada findLargest que recebe como parâmetro dois números: 
num1 e num2. A função deve dar um *console.log* com a frase ‘num1’ is the largest number se o num1 
for o maior número,
‘num2’ is the largest number se o num2 for o maior número ou num1 is equal to num2 se os dois números 
forem iguais.
Para testar seu código:
depois de declarar a função, chame ela passando os seguintes parâmetros, 
e deve aparecer essa resposta:

------
findLargest(16,45) //"45 the largest number"
findLargest(34,10) //"34 is the largest number"
findLargest(42,42) //"42 is equal to 42"
------

TRADUÇOES:

findLargest: encontre o maior

‘num1’is the largest number: num1 é o maior número

‘num2’is the largest number: num2 é o maior número

num1 is equal to num2: num 1 é igual ao num2

*/

// Para testar seu código:
// depois de declarar a função, chame ela passando os seguintes parâmetros,
// e deve aparecer essa resposta:

function findLargest(num1, num2) {
  if (num1 > num2) {
    console.log(num1 + " is the largest number");
  } else if (num1 < num2) {
    console.log(num2 + " is the largest number");
  } else {
    console.log(num1 + " is equal to " + num2);
  }
}

console.log(findLargest(16, 45)); //"45 the largest number"
console.log(findLargest(34, 10)); //"34 is the largest number"
console.log(findLargest(42, 42)); //"42 is equal to 42"
