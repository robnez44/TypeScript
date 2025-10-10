function printToConsole(constructor: Function){
    console.log(constructor)
}

const printToConsoleConditional = (print: boolean = false):Function => {
    if (print){
        return printToConsole;
    }else {
        return () => {}
    }
}

const bloquearPrototipo = function(constructor: Function){
    Object.seal(constructor)
    Object.seal(constructor.prototype)
}


function CheckValidPokemonID(){
    return function(target: any, properyKey: string, descriptor: PropertyDescriptor){

        const originalMethod = descriptor.value;

        descriptor.value = (id: number) => {
            if(id < 1 || id > 800){
                return console.error('EL ID DEL POKEMON DEBE ESTAR ENTRE 1 Y 800')
            } else {
                return originalMethod;
            }
        }
    }
}


function readOnly( isWritable: boolean = true): Function{
    return function(target: any, properyKey: string){

        const descriptor: PropertyDescriptor = {
            get(){
                console.log(this);
                return 'Fernando';
            },
            set(this, val){
                // console.log(this, val);
                Object.defineProperty(this, properyKey, {
                    value: val,
                    writable: !isWritable,
                    enumerable: false
                })
            }
        }

        return descriptor;

    }
}











@bloquearPrototipo
@printToConsoleConditional( false )
export class Pokemon {

    @readOnly()
    public publicApi: string = 'https://pokeapi.com';

    constructor(
        public name: string
    ) {}

    @CheckValidPokemonID()
    savePokemonToDB(id: number){
        console.log(`Pokemon guardado ${id}`); 
    }
}