export const printObjetc = (arg: any) => {
    console.log(arg);
}

export function genericFunction<T>(argument: T){
    return argument;
}

export const genericFunctionArrow = <T>( arg: T) => arg;