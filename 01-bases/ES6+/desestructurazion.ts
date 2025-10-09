(() => {

    type Avenger = {
        nick: string;
        ironman: string;
        vision: string;
        activo: boolean;
        poder: number;
    }

    const avengers = {
        nick: 'Samuel L. Jackson',
        ironman: 'Robert Downey Jr.',
        vision: 'Paul Bettany',
        activo: true,
        poder: 1500.123423
    }

    // const { poder, vision } = avengers;
    // console.log(    poder.toFixed(2), vision.toUpperCase()  );

    const printAvenger = (  { ironman, ...resto }:Avenger   ) => {
        console.log(ironman, resto);
    }

    // printAvenger(avengers);

    const avengersArr: [string, boolean, number] = ['Cap. America', true, 250.11];

    const [ capi , ironman , seriaUnNumero ] = avengersArr;
    console.log(ironman)

})();