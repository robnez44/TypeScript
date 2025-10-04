(() => {


    let avengers: number = 10;

    console.log(avengers);

    const villains: number = 20;

    if (avengers > villains) {
        console.log('We are saved');
    } else {
        console.log('We are dead');
    }

    avengers = Number('55A');

    console.log({ avengers });


})();