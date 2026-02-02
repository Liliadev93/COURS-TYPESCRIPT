"use strict";
let num1 = 24;
let num2 = 0;
let numOrString = "hello"; //ici ca sʼappelle un union
num2 = 42;
console.log(num2);
numOrString = 100;
console.log(numOrString);
//Tableaux
let arr = ["chien", "chat", "hamster"];
arr[1] = "cheval";
let tableau1 = [];
let tableau2 = [];
tableau2.push(12);
tableau2.push(true);
const zidane = {
    id: 0,
    name: "Zidane",
    //jersey: number, //ne fonctionne pas car il faut se creer une interface avant de vouloir rajouter une clée dans un object dont on ne connait pas encore la valeur
    jersey: 10,
};
console.log(zidane);
// les classes
class Singer {
    constructor(id, name, alive) {
        this.id = id;
        this.name = name;
        this.alive = alive;
    }
}
const prince = new Singer(0, "Prince", false);
console.log(prince);
// Les fonctions
const sayMyName = (name) => {
    console.log(`Bonjour ${name}`);
};
sayMyName("Lilia");
const ageDuCapitaine = (age, size) => {
    if (size) {
        console.log(`Le capitaine a ${age} ans et mesure ${size} cm`);
    }
    else {
        console.log(`Le capitaine a ${age} ans`);
    }
};
ageDuCapitaine(16, 185);
// enum & tuple
//enum
var Role;
(function (Role) {
    Role[Role["ADMIN"] = 0] = "ADMIN";
    Role[Role["PREMIUM"] = 1] = "PREMIUM";
    Role[Role["BASIC"] = 2] = "BASIC";
})(Role || (Role = {}));
console.log(Role.ADMIN);
//tuple
const user1 = {
    name: "Julien",
    attributes: [false, "author"],
    role: Role.ADMIN,
};
if (user1.role === Role.ADMIN) {
    console.log("connexion spéciale");
}
//# sourceMappingURL=index.js.map