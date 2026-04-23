const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

abstract class Personaje {
    constructor(protected nombre: string, private _vida: number) {}

    get vida(): number { return this._vida; }

    abstract usarHabilidad(): void;

    public mostrarEstado(): void {
        console.log(`[ ESTADO ] Personaje: ${this.nombre} | HP: ${this._vida}`);
    }
}

class Guerrero extends Personaje {
    usarHabilidad(): void {
        console.log(`${this.nombre} usa [GOLPE DE ESPADA]: causa 50 de daño físico!`);
    }
}

class Mago extends Personaje {
    usarHabilidad(): void {
        console.log(`${this.nombre} usa [BOLA DE FUEGO]: explosión mágica en área!`);
    }
}

class Sanador extends Personaje {
    usarHabilidad(): void {
        console.log(`${this.nombre} usa [CURACIÓN]: recupera puntos de vida para el equipo!`);
    }
}


console.log("--- SELECCIÓN DE HABILIDAD ---");
console.log("1: Guerrero | 2: Mago | 3: Sanador");

rl.question("Elija su clase: ", (opcion: string) => {

    let heroe: Personaje;

    if (opcion === "1") {
        heroe = new Guerrero("Ragnar", 150);
    } else if (opcion === "2") {
        heroe = new Mago("Gandalf", 80);
    } else if (opcion === "3") {
        heroe = new Sanador("Lifeline", 100);
    } else {
        console.log("Opción inválida");
        rl.close();
        return;
    }

    heroe.mostrarEstado();
    heroe.usarHabilidad();

    rl.close();
});