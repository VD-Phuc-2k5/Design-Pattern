interface Iterator<T> {
    hasNext(): boolean;
    next(): T;
}

interface IterableCollection<T> {
    createIterator(): Iterator<T>;
}

export { Iterator, IterableCollection };
