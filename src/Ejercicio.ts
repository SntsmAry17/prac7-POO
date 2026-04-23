import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

abstract class DispositivoSeguridad {
    constructor(protected ubicacion: string) {}

    abstract activar(): void;
}

class Alarma extends DispositivoSeguridad {
    activar(): void {
        console.log(`Alarma activada en ${this.ubicacion}.`);
    }
}

class Aspersores extends DispositivoSeguridad {
    activar(): void {
        console.log(`Aspersores en ${this.ubicacion} abiertos.`);
    }
}

class Luces extends DispositivoSeguridad {
    activar(): void {
        console.log(`Luces encendidas en ${this.ubicacion}.`);
    }
}

const dispositivos: DispositivoSeguridad[] = [
    new Alarma("Salones"),
    new Aspersores("Pasillos"),
    new Luces("salidas de Emergencia")
];

console.log("====PANEL DE CONTROL DE EMERGENCIAS====");

rl.question("¿Desea activar el protocolo de emergencia? (si/no): ", (respuesta: string) => {
    if (respuesta.toLowerCase() === "si") {
        console.log("\n!!! INICIANDO PROTOCOLO !!!\n");
        
        dispositivos.forEach(dispositivo => {
            dispositivo.activar();
        });
    } else {
        console.log("Sistema en espera.");
    }
    rl.close();
});