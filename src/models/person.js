export class Person {
    constructor(name, email, phone) {
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    copyInstance() {
        return new Person(this.name, this.email, this.phone);
    }
}

