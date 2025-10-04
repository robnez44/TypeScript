(() => {

    const addNumber = (a: number, b: number) => a+b;

    const greet = (name: string ) => `HOla ${name}`;

    const saveTheWorld = () => `El mundo esta salvado`;



    let myFunction: (y:string) => string;

    // myFunction = 10
    // console.log(myFunction)

    myFunction = addNumber;
    console.log(myFunction(1,2))

    myFunction = greet;
    console.log(myFunction('Fernando'))

    myFunction = saveTheWorld;
    console.log(myFunction())



})();