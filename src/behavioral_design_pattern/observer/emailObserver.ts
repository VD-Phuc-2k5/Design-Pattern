import { IObserver, IOrder } from "./interfaces";

class EmailObserver implements IObserver<IOrder> {
    public update(data: IOrder): void {
        console.log("EmailObserver: Sending email notification with data:");
        console.log(data);
    }
}

export { EmailObserver };
