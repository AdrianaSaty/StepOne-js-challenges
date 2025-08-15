// Utilizando o while, faça uma estrutura de repetição que dê o console dos números 50 a 100.
let i = 50;

while (i >= 50 && i <= 100) {
  console.log(i);
  i++;
}

// Utilizando o while, faça uma estrutura de repetição que dê o console somente dos números pares,
// começando no 2 e indo até 100.
let e = 2;

while (e <= 100) {
  let r = e % 2;
  if (r == 0) {
    console.log(e);
  }
  e++;
}

let s = 100;

// Utilizando o while, faça uma estrutura de repetição que dê o console dos números 100 a 1.

while (s >= 1) {
  console.log(s);
  s--;
}
