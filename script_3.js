let etages = prompt("Combien d'étages veux-tu ?");
etages = Number(etages);

for (let i = 1; i <= etages; i++) {
  let espace = " ".repeat(etages - i);
  let diese = "#".repeat(i);
  console.log(espace + diese);
}