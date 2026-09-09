class User {
    constructor(
        public name?: string,
        public email?: string,
        public phoneNumber?: string,
        public address?: string,
        public age?: number,
        public gender?: string,
        public isActive?: boolean,
    ) {}
}

export { User };
