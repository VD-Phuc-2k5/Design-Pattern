import { IObserver, IOrder } from "./interfaces";

class OrderService {
    private observers: IObserver<IOrder>[] = [];

    public addObserver(observer: IObserver<IOrder>): void {
        this.observers.push(observer);
    }

    public removeObserver(observer: IObserver<IOrder>): void {
        this.observers = this.observers.filter(
            (obs: IObserver<IOrder>): boolean => obs !== observer,
        );
    }

    public notifyObservers(order: IOrder): void {
        this.observers.forEach((observer: IObserver<IOrder>): void => {
            observer.update(order);
        });
    }
}

export { OrderService };
