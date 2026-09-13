import { IterableCollection, Iterator } from "./interfaces";
import { BookIterator } from "./bookIterator";

class BookCollection implements IterableCollection<string> {
    private books: string[] = [];

    public addBook(book: string): void {
        this.books.push(book);
    }

    public createIterator(): Iterator<string> {
        return new BookIterator(this.books);
    }
}

export { BookCollection };
