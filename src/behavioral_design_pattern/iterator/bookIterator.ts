import { Iterator } from "./interfaces";

class BookIterator implements Iterator<string> {
    private index: number = 0;

    constructor(private books: string[]) {}

    public hasNext(): boolean {
        return this.books.length > this.index;
    }

    public next(): string {
        return this.books[this.index++];
    }
}

export { BookIterator };
