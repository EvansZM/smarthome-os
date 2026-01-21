class Dispositivo {
    #encendido;

    constructor(nombre, ubicacion) {
        this.nombre = nombre;
        this.ubicacion = ubicacion;
        this.#encendido = false;
    }

    get estado() {
        return this.#encendido ? '🟢 Encendido' : ' 🔴 Apagado';
    }

    encender() {
        this.#encendido = true;
        console.log(`🟢 ${this.nombre} encendido`);
    }

    apagar() {
        this.#encendido = false;
        console.log(`🔴 ${this.nombre} apagado`);
    }

};