let id = 1;
function Book(id, title, author, price)
{
    this.id = id++;
    this.title = title;
    this.author = author;
    this.price = price;
}

function BookStore()
{
    this.bookStore = [];
}

BookStore.prototype.getAllBooks = function ()
{
    return this.bookStore;
}


BookStore.prototype.getBook = function (bookId)
{
    const found = this.bookStore.find(book => book.id === bookId);
    if(!found) return null;
    return found;
}

BookStore.prototype.addBook = function(title, author, price)
{
    const book = new Book(title, author, price);
    this.bookStore.push(book);
    return book;
}

BookStore.prototype.deleteBook = function(bookId)
{
    const bookIndexToDelete = this.bookStore.findIndex(book => book.id === bookId);
    if(!bookIndexToDelete) return null;
    const deletedBook = this.bookStore.splice(bookIndexToDelete, 1);
    if(!deletedBook) return null;
    return deletedBook;

}

module.exports = { BookStore, Book }