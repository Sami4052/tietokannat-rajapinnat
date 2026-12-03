// 1. Assosiatiivinen taulukko: jokainen rivi on olio, jonka kentät vastaavat book-taulua
const bookArray = [
    { id_book: 1, name: "Tuntematon sotilas", author: "Vaino Linna", isbn: "978-951-0-11111-1" },
    { id_book: 2, name: "Sinuhe egyptilainen", author: "Mika Waltari", isbn: "978-951-0-22222-2" },
    { id_book: 3, name: "Puhdistus", author: "Sofi Oksanen", isbn: "978-951-0-33333-3" }
];

// 2. Tietotyyppi
console.log("Tietotyyppi:", typeof bookArray);

// 3. Koko sisältö
console.log("Koko bookArray:");
console.log(bookArray);

// 4. Ensimmäinen rivi
console.log("Ensimmainen rivi:");
console.log(bookArray[0]);

// 5. Ensimmäisen kirjan nimi
console.log("Ensimmaisen kirjan nimi:", bookArray[0].name);

// 6. Rivien määrä
console.log("Rivien maara:", bookArray.length);

// 7. Kaikkien kirjojen nimet
console.log("Kaikkien kirjojen nimet:");
for (const book of bookArray) {
    console.log(book.name);
}