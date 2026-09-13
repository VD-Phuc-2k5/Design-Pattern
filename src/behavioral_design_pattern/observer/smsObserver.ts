import { IObserver, IOrder } from "./interfaces";

class SMSObserver implements IObserver<IOrder> {
    public update(data: IOrder): void {
        console.log("SMSObserver: Sending SMS notification with data:");
        console.log(data);
    }
}

export { SMSObserver };
