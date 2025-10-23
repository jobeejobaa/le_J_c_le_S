const books = [
    { title: 'Gatsby le magnifique', id: 133712, rented: 39 },
    { title: 'A la recherche du temps,perdu', id: 237634, rented: 28 },
    { title: 'Orgueil & Préjugés', id: 873495, rented: 67 },
    { title: 'Les frères Karamazov', id: 450911, rented: 55 },
    { title: 'Dans les forêts de Sibérie', id: 8376365, rented: 15 },
    { title: 'Pourquoi jai mangé mon père', id: 450911, rented: 45 },
    { title: 'Et on tuera tous les affreux', id: 67565, rented: 36 },
    { title: 'Le meilleur des mondes', id: 88847, rented: 58 },
    { title: 'La disparition', id: 364445, rented: 33 },
    { title: 'La lune seule le sait', id: 63541, rented: 43 },
    { title: 'Voyage au centre de la Terre', id: 4656388, rented: 38 },
    { title: 'Guerre et Paix', id: 748147, rented: 19 }
];

//Est-ce que tous les livres ont été au moins empruntés une fois ?
const rentedbooks = books.every(books => {
    return books.rented >= 1 ;
});
console.log(`Est-ce que tous les livres ont été au moins empruntés une fois ? ${rentedbooks}`);

//Quel est livre le plus emprunté ?
console.log("Le livre le plus emprunté est : ");
const mostrented = books.reduce((max, book) => {
    return book.rented > max.rented ? book : max;
});
console.log(mostrented);

//Quel est le livre le moins emprunté ?
console.log("Le livre le moins emprunté est : ");
const minrented = books.reduce((min, book) => {
    return book.rented < min.rented ? book : min;
});
console.log(minrented);

//Trouve le livre avec l'ID: 873495 ;
console.log("le livre avec l'ID 873495 est : ");
const bookid = books.find(book => book.id === 873495);
console.log(`${bookid.title}`);


//Supprime le livre avec l'ID: 133712 ;
let indexASupprimer = books.findIndex(book => book.id === 133712);
if (indexASupprimer !== -1) {
    books.splice(indexASupprimer, 1);
}
console.log(`le livre ${indexASupprimer.title} est supprimer`)


//Trie les livres par ordre alphabétique (sans celui avec l'ID 133712 car il est supprimé).
let alphabooks = books.sort((a, b) => a.title.localeCompare(b.title));
console.log("les livres en ordre alphabetique : ")
console.log(alphabooks)