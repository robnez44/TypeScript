import { genericFunction, genericFunctionArrow, printObjetc } from "../generics/generics";
import { Hero, Villain } from "../interfaces";

// printObjetc(123);
// printObjetc(new Date());
// printObjetc( { a:1, b:2, c:3 } );
// printObjetc([1,2,3,4,5,6,7,8,9]);
// printObjetc('HOla mundo');

// console.log(genericFunctionArrow(new Date).getMilliseconds());
// console.log(genericFunctionArrow( 'holamundo' ).toUpperCase() )
// console.log(genericFunctionArrow(3.25343).toFixed(2));

const deadpool = {
    name: 'Deadpool',
    realName: 'Wade Winston Wilson',
    // dangerLevel: 130,
}

console.log( genericFunctionArrow(deadpool) )