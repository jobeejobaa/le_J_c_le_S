
console.log("coucou depuis la console");
//commentaire sur une ligne
console.log("Ceci n'est pas un commentaire")
/* commentaire écrit sur 
plusieurs lignes*/

let data1 = "variable en let définie dans le bloc principal";

{ //début du sous-bloc

    data1 = "variable en let modifiée dans le sous-bloc";
    var data2 = "variable en var définie dans le sous-bloc";
    var data3 = "variable en let définie dans le sous-bloc";

} //fin du sous-bloc

console.log(data1); // "variable let modifiée dans le sous-bloc"
console.log(data2); // "variable var définie dans le sous-bloc"
console.log(data3); // On aura une erreur : data3 n'est pas visible dans le bloc principal

{
    let a = 1;
    let b = 1;
    a++
    console.log(a);
    console.log(b += 2);
}

let a = "Bonjour", b = "Monde";
console.log(a + " " + b);

let statusDeTHP = ["Moussaillon", "Corsaire", "Renégat"];
console.log(statusDeTHP[0]);
console.log(statusDeTHP.length);
statusDeTHP[0] = "La moussaille";
console.log(statusDeTHP[0]);
statusDeTHP.push("Flibustier");
console.log(statusDeTHP[3]);
statusDeTHP.unshift("Pirate");
console.log(statusDeTHP[4]);
console.log(statusDeTHP[0]);

statusDeTHP.pop()//suprime le dernier element 
statusDeTHP.shift() //supprimera le premier
statusDeTHP.splice(0,2) //qui enlèvera 2 éléments à partir de l'indice 0.
statusDeTHP.slice(2,4) //te retourne un array issue du array initial (une sorte de sous-array). Ses valeurs seront entre l'index 2 (inclus) et 4 (exclus).
console.log(statusDeTHP);

{
let a = 3;
console.log("Bonjour à tous les "+ a);
console.log(a + "3");
};

let numStudent = 4;
let statement = `Dans mon groupe on est ${numStudent} moussaillons`;
console.log(statement);

console.log("The Hacking Project"[0]);
console.log("The Hacking Project".length);

console.log("The Hacking Project".indexOf("Hack"))

console.log("The Hacking Project".toLowerCase())// et toUpperCase()

{
const contentOfTHP = "Git-Ruby-Rails-HTML-CSS-JS";
const lesson = contentOfTHP.split("-");
console.log(lesson[0]); // "Git"
console.log(lesson[5]); // "JS"
};


const contentOfTHP = "Git-Ruby-Rails-HTML-CSS-JS";
const lessonsArray = contentOfTHP.split("-"); // Crée un tableau à partir de la chaîne
const lesson = lessonsArray.join(", "); // Joint le tableau avec une virgule
console.log(lesson); // "Git, Ruby, Rails, HTML, CSS, JS"


let THPSessionNum2 = {
numOfMouss: 80,
cities: ["Paris", "Lyon", "Montpellier"],
successRate: 0.80,
sessionMoto: "keep pushing to the top"
};
console.log(THPSessionNum2.numOfMouss);
console.log(THPSessionNum2.sessionMoto);

THPSessionNum2.numOfMouss = 79; // je modifie un attribut existant
console.log(THPSessionNum2.numOfMouss);
THPSessionNum2.favoriteLesson = "Présentation de Sinatra" //je rajoute un attribut
console.log(THPSessionNum2); //j'imprime tout l'objet pour voir

let attributName = "successRate";
console.log(THPSessionNum2[attributName]);

/* 
>= signifie "supérieur ou égal à". > signifie strictement supérieur
<= signifie "inférieur ou égal à". < signifie strictement inférieur
!== signifie "contenu ou type différent de". Veuillez noter qu'il y a 2 signes "égal".
=== signifie "contenu ET type égal à". Veuillez noter qu'il y a 3 signes "égal".*/

console.log("36" == 36); // va retourner TRUE car le contenu est identique
console.log("36" === 36); // va retourner FALSE car d'un côté on a un string et de l'autre un number

let number = 2; //fais ensuite le test avec d'autres valeurs
if(number > 0) {
console.log("number est positif");
} 

{
let number = -1; //fais ensuite le test avec d'autres valeurs (positives et négatives)
if(number > 0) {
console.log("number est positif");
} else if(number === 0) {
console.log("number est nul");
} else {
console.log("number est négatif");
} 
}

if (true && true) {
console.log("ce message s'affiche car avec un ET, si les deux conditions sont à TRUE, le résultat est TRUE");
}
if (true || false) {
console.log("ce message s'affiche car avec un OU, si l'une des conditions est à TRUE, le résultat est TRUE");
} 
if (!false) {
console.log("ce message s'affiche car un NON sur FALSE donne TRUE");
}

weekNum = 8; //teste avec plusieurs valeurs
switch (weekNum) {
case 1:
console.log("Semaine 1 - Introduction au Code");
break;
case 2:
console.log("Semaine 2 - Découverte de Ruby");
break;
case 3:
console.log("Semaine 3 - Programmation Orientée Objet");
break;
case 4:
console.log("Semaine 4 - Initiation à Rails");
break;
case 5:
console.log("Semaine 5 - Rails intermédiaire");
break;
case 6:
console.log("Semaine 6 - Rails avancé");
break;
case 7:
console.log("Semaine 7 - HTML / CSS et intro au JS");
break;
case 8:
console.log("Semaine 8 - JavaScript de front");
break;
}

{
let number = 3; //fais aussi le test avec un chiffre non nul
if (number) {
    console.log("ce message ne s'affiche que si number est non nul ");
}

let string = "mot"; //fais aussi le test avec un mot non vide
if (string) {
    console.log("ce message ne s'affiche que si string est non vide");
}

let myVariable = ["mot","ici","la"]// ici, myVariable sera undefined. Fais aussi le test en lui donnant une valeur: number, string, array ou autre.
if (myVariable) {
    console.log("ce message ne s'affiche que si myVariable contient une valeur ");
}}

for(var count = 0; count <=5; count++){
  console.log(`on va compter jusqu'à 5 : ${count}`);
}

console.log(count); // Va créer une erreur car count est en let et donc son scope est limité au bloc for.
//passe count en var pour tester ce que ça donne


/*let word = "";
let letter;

while (true) {
    letter = prompt('Tape UNE lettre stp :');

    if (letter) {
        word += letter; //on rajoute la lettre saisie à la suite du mot
        console.log(word);
    } else { // on rentre dans ce else si letter est vide (l'utilisateur ne saisit rien)
        break; // On quitte la boucle
    }
}
console.log(`voilà ce que tu as tapé : ${word}`);*/

//On déclare d'abord un array
  let weeksOfTHPArray = ["Semaine 1 - Introduction au Code", "Semaine 2 - Découverte de Ruby", "Semaine 3 - Programmation Orientée Objet", "Semaine 4 - Initiation à Rails"];

//On déclare ensuite un objet
let weeksOfTHPObject = {Semaine5: "Rails intermédiaire", Semaine6: "Rails avancé", Semaine7: "HTML / CSS et intro au JS", Semaine8: "JavaScript de front"};

console.log("**********Parcourons le array :")
for(let index in weeksOfTHPArray) {
  console.log(index); // index va aller de 0 à 3
  console.log(weeksOfTHPArray[index]);
}

console.log("**********Parcourons l'objet :")
for(let weekAttribut in weeksOfTHPObject) {
  console.log(weekAttribut); //weekAttribut va avoir les valeurs "Semaine5" à "Semaine8"
  console.log(weeksOfTHPObject[weekAttribut]);

  console.log("**********Parcourons le array en forEach :")
weeksOfTHPArray.forEach(weekContent => {
  console.log(weekContent)
});
}

function sayHello() {
  console.log("Bonjour toi !");
}

sayHello();


const multiply = function(inputNumber1, inputNumber2) {
  let outputNumber = inputNumber1 * inputNumber2;
  return outputNumber;
}

console.log(multiply(2, 3));

const otherMultiply = multiply; //On peut ainsi affecter la fonction à une autre variable
console.log(otherMultiply(2, 3));

const multiply = (inputNumber1, inputNumber2) => {
  let outputNumber = inputNumber1 * inputNumber2;
  return outputNumber;
}