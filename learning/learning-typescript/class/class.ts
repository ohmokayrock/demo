class House {
    private color: string;
    private owner: string;

    constructor(color: string, owner: string) {
        this.color = color;
        this.owner = owner;
    }

    prinOwner() {
        console.log(`house owner is ${this.owner} and ${this.color}`);
    }
}


class House2 {
    constructor(
        private color: string,
        private owner: string
    ) {

    }
    prinOwner() {
        console.log(`house owner is ${this.owner} and ${this.color}`);
    }
}

const myHouse = new House("White", "Malee");
myHouse.prinOwner();