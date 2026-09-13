interface IOrder {
    id: string;
    customer: string;
    items: string[];
}

interface IObserver<T> {
    update(data: T): void;
}

export { IObserver, IOrder };
