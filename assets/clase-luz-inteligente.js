class LuzInteligente extends Dispositivo {
    constructor(nombre, ubicacion, color = 'Blanco') {
        super(nombre, ubicacion);
        this.color = color;
    }

    cambiarColor(nuevoColor) {
        let temporal = this.color;
        this.color = nuevoColor;
        console.log(`🎨 Luz ${temporal} cambió a color ${this.color}`)

    }

    encender() {
        super.encender();
        console.log(`El comolr que brilla es ${this.color}`)
    }


};