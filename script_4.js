const entrepreneurs = [
    { first: 'Steve', last: 'Jobs', year: 1955 },
    { first: 'Oprah', last: 'Winfrey', year: 1954 },
    { first: 'Bill', last: 'Gates', year: 1955 },
    { first: 'Sheryl', last: 'Sandberg', year: 1969 },
    { first: 'Mark', last: 'Zuckerberg', year: 1984 },
    { first: 'Beyonce', last: 'Knowles', year: 1981 },
    { first: 'Jeff', last: 'Bezos', year: 1964 },
    { first: 'Diane', last: 'Hendricks', year: 1947 },
    { first: 'Elon', last: 'Musk', year: 1971 },
    { first: 'Marissa', last: 'Mayer', year: 1975 },
    { first: 'Walt', last: 'Disney', year: 1901 },
    { first: 'Larry', last: 'Page', year: 1973 },
    { first: 'Jack', last: 'Dorsey', year: 1976 },
    { first: 'Evan', last: 'Spiegel', year: 1990 },
    { first: 'Brian', last: 'Chesky', year: 1981 },
    { first: 'Travis', last: 'Kalanick', year: 1976 },
    { first: 'Marc', last: 'Andreessen', year: 1971 },
    { first: 'Peter', last: 'Thiel', year: 1967 }
    ];

/* Réalise un script script_4.js qui affichera dans la console les questions suivantes et leur réponses :

Filtre dans cette liste les entrepreneurs qui sont nés dans les années 70 ;
Sors une array qui contient le prénom et le nom des entrepreneurs ;
Quel âge aurait chaque inventeur aujourd'hui ?
Trie les entrepreneurs par ordre alphabétique du nom de famille.*/

//les entrepreneurs nés dans les années 70
console.log(" Entrepreneurs nés dans les années 70 :");
const bornInThe70s = entrepreneurs.filter(entrepreneur => {
    return entrepreneur.year >= 1970 && entrepreneur.year < 1980;
});
console.log(bornInThe70s);
console.log("\n");

//une array qui contient le prénom et le nom des entrepreneurs
console.log(" Prénoms et noms des entrepreneurs :");
const fullNames = entrepreneurs.map(entrepreneur => {
    return `${entrepreneur.first} ${entrepreneur.last}`;
});
console.log(fullNames);
console.log("\n");

//âge aurait chaque inventeur aujourd'hui ?
console.log("Âge de chaque entrepreneur aujourd'hui (2025) :");
const ages = entrepreneurs.map(entrepreneur => {
const age = 2025 - entrepreneur.year;
    return `${entrepreneur.first} ${entrepreneur.last} aurait ${age} ans`;
});
ages.forEach(age => console.log(age));
console.log("\n");

// Trie par ordre alphabétique du nom de famille
console.log("Entrepreneurs triés par nom de famille :");
const sortedByLastName = [...entrepreneurs].sort((a, b) => {
    if (a.last < b.last) return -1;
    if (a.last > b.last) return 1;
    return 0;
});
console.log(sortedByLastName);