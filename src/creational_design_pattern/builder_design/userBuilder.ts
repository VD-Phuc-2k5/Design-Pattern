import { User } from "./user";

class UserBuilder {
    private user: User;

    constructor() {
        this.user = new User();
    }

    setName(name: string): UserBuilder {
        this.user.name = name;
        return this;
    }

    setEmail(email: string): UserBuilder {
        this.user.email = email;
        return this;
    }

    setPhoneNumber(phoneNumber: string): UserBuilder {
        this.user.phoneNumber = phoneNumber;
        return this;
    }

    setAddress(address: string): UserBuilder {
        this.user.address = address;
        return this;
    }

    setAge(age: number): UserBuilder {
        this.user.age = age;
        return this;
    }

    setGender(gender: string): UserBuilder {
        this.user.gender = gender;
        return this;
    }

    setIsActive(isActive: boolean): UserBuilder {
        this.user.isActive = isActive;
        return this;
    }

    build(): User {
        return this.user;
    }
}

export { UserBuilder };
