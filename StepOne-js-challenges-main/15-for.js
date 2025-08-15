// Utilizando o for, faça uma estrutura de repetição que dê o console dos números 50 a 100.

for (let i = 50; i <= 100; i++) {
  console.log(i);
}
// Utilizando o for, faça uma estrutura de repetição que dê o console somente dos números pares,
// começando no 2 e indo até 100.

for (let p = 2; p <= 100; p++) {
  let r = p % 2;
  if (r == 0) {
    console.log(p);
  }
}

// Utilizando o for, faça uma estrutura de repetição que dê o console dos números 100 a 1.

for (let i = 100; i >= 1; i--) {
  console.log(i);
}