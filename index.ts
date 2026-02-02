let num1 = 24;
let num2: number = 0;
let numOrString: number | string = "hello"; //ici ca sʼappelle un union

num2 = 42;
console.log(num2);

numOrString = 100;
console.log(numOrString);

//Tableaux

let arr = ["chien", "chat", "hamster"];
arr[1] = "cheval";
let tableau1: string[] = [];
let tableau2: (number | boolean)[] = [];

tableau2.push(12);
tableau2.push(true);

//Les objects

interface Player {
    id: number;
    name: string;
    jersey?: number; //le ? permet de rendre la clée optionnelle
}

const zidane: Player = {
    id: 0,
    name: "Zidane",
    //jersey: number, //ne fonctionne pas car il faut se creer une interface avant de vouloir rajouter une clée dans un object dont on ne connait pas encore la valeur
    jersey: 10,
};
console.log(zidane);

// les classes

class Singer {
    id: number;
    name: string;
    alive: boolean;

    constructor(id: number, name: string, alive: boolean) {
        this.id = id;
        this.name = name;
        this.alive = alive;
    }
}

const prince = new Singer(0, "Prince", false);
console.log(prince);

// Les fonctions
const sayMyName = (name: string) => {
    console.log(`Bonjour ${name}`);
};

sayMyName("Lilia");

const ageDuCapitaine = (age: number | string, size?: number) => {
    if (size) {
        console.log(`Le capitaine a ${age} ans et mesure ${size} cm`);
    } else {
        console.log(`Le capitaine a ${age} ans`);
    }
};

ageDuCapitaine(16, 185);

// enum & tuple
//enum
enum Role {
    ADMIN,
    PREMIUM,
    BASIC,
}
console.log(Role.ADMIN);

interface User {
    name: string;
    attributes: [number | boolean, string];
    role: Role;
}

//tuple
const user1: User = {
    name: "Julien",
    attributes: [false, "author"],
    role: Role.ADMIN,
};

if (user1.role === Role.ADMIN) {
    console.log("connexion spéciale");
}
