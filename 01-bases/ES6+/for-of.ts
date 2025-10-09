(() => {

    type Avenger = {
        name: string;
        weapon: string;
    }

    const ironman: Avenger = {
        name: 'ironman',
        weapon: 'armorsuit'
    }

    const capi: Avenger = {
        name: 'capitan america',
        weapon: 'escudo'
    }

    const hulk: Avenger = {
        name: 'hulk',
        weapon: 'fists'
    }

    const avengers: Avenger[] = [ironman, hulk, capi];

    for (const avenger of avengers) {
        console.log(avenger);
    }




})();