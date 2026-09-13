interface IBulb {
    onLight(): void;
    offLight(): void;
}

interface ICommand {
    execute(): void;
}

export { IBulb, ICommand };
