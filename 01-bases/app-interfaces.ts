// Crear interfaces

interface Auto {
  encender: boolean;
  velocidadMaxima: number;
  acelear (): void;
}

// Cree una interfaz para validar el auto (el valor enviado por parametro)
const conducirBatimovil = ( auto:Auto ):void => {
  auto.encender = true;
  auto.velocidadMaxima = 100;
  auto.acelear();
}

const batimovil:Auto = {
  encender:false,
  velocidadMaxima:0,
  acelear(){
    console.log("...... gogogo!!!");
  }
}

// Cree una interfaz con que permita utilzar el siguiente objeto
// utilizando propiedades opcionales

interface Wason {
  reir?: boolean;
  comer?: boolean;
  llorar?: boolean;
}

const guason = {
  reir: true,
  comer:true,
  llorar:false
}

const reir = ( guason:Wason ):void => {
  if( guason.reir ){
    console.log("JAJAJAJA");
  }
}


// Cree una interfaz para la siguiente funcion

interface City {
  (ciudadanos:string[]): number;
}

const ciudadGotica = ( ciudadanos:string[] ):number => {
  return ciudadanos.length;
}

// Cree una interfaz que obligue crear una clase
// con las siguientes propiedades y metodos

interface Citizen {
        name: string;
        age: number;
        sex: boolean;
        estadoCivil: boolean;
        printBio():void;
    }

/*
  propiedades:
    - nombre
    - edad
    - sexo
    - estadoCivil
    - imprimirBio(): void // en consola una breve descripcion.
*/
class Persona implements Citizen {

  name: string;
  age: number;
  sex: boolean;
  estadoCivil: boolean;

  printBio():void {
    console.log('Lorem ipsum')
  }

  constructor(name: string, age: number, sex: boolean, estadoCivil: boolean) {
    this.name = name;
    this.age = age;
    this.sex = sex;
    this.estadoCivil = estadoCivil;
  }
}