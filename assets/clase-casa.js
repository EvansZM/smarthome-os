class Casa{
    constructor (){
        this.dispositivos = [];
    }

    conectarDispositivo(dispositivo){
        this.dispositivos.push(dispositivo);
        console.log('💻 Se ha detectado un nuevo dispositivo de hardaware');
    }

    listarDispositivos(){

        for(const dispositivo of this.dispositivos){
            console.log(``)
        }

    }


}