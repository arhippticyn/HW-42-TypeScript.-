abstract class House {
    protected door: boolean = false
    protected key: Key
    protected tenants: Person[] = []
    constructor(key: Key) {
        this.key = key
    }
    comeIn(person: Person) {
        if (this.door) {
            this.tenants.push(person)
        }
    }
    abstract openDoor(key: Key): void
}

class MyHouse extends House {
    openDoor(key: Key): void {
        if (this.key.getSignature() === key.getSignature()) {
            this.door = true
        }
    }
}

class Key {
    private siganture: number
    constructor() {
        this.siganture = Math.floor(Math.random() * 10000)
    }

    getSignature(): number {
        return this.siganture
    }

}

class Person {
    private key: Key

    constructor(key: Key) {
        this.key = key
    }

    getKey(): Key {
        return this.key
    }
}


const key = new Key()
const person = new Person(key)
const house = new MyHouse(key)
house.openDoor(key)
house.comeIn(person)
console.log(house);
