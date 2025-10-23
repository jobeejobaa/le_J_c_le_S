let number = prompt('Donne-moi un nombre ?');
number = Number(number);
let result = 1;
for (let i = 1; i <= number; i++) {
  result = result * i;  
}

console.log(`le resultat est ${result}`);