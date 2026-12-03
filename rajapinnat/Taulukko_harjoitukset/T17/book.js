// Olio luodaan suoraan ilman luokkaa (object literal)
const book = {

    bookArray: [
        { id_book: 1, name: "Tuntematon sotilas", author: "Vaino Linna", isbn: "978-951-0-11111-1" },
        { id_book: 2, name: "Sinuhe egyptilainen", author: "Mika Waltari", isbn: "978-951-0-22222-2" },
        { id_book: 3, name: "Puhdistus", author: "Sofi Oksanen", isbn: "978-951-0-33333-3" }
    ],

    // Tulostaa koko bookArrayn
    getAllBooks: function () {
        console.log(this.bookArray);
    },

    // Tulostaa kirjan, jonka id_book on x
    getOneBook: function (x) {
        const found = this.bookArray.find(b => b.id_book === x);
        if (found) {
            console.log(found);
        } else {
            console.log("Kirjaa id:lla " + x + " ei loydy");
        }
    },

    // Lisää uuden kirjan bookArrayhin
    addBook: function (id_book, name, author, isbn) {
        this.bookArray.push({ id_book: id_book, name: name, author: author, isbn: isbn });
    }
};

// Testaus
console.log("--- getAllBooks ---");
book.getAllBooks();

console.log("--- getOneBook(2) ---");
book.getOneBook(2);

console.log("--- getOneBook(99) ---");
book.getOneBook(99);

console.log("--- addBook ja getAllBooks ---");
book.addBook(4, "Seitseman veljesta", "Aleksis Kivi", "978-951-0-44444-4");
book.getAllBooks();