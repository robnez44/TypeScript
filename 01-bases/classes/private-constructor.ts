(() => {

    class Apocalipsis {

        static instance:Apocalipsis;

        constructor(
            public name: string
        ) {
            
        }

        static callApocalipsis(): Apocalipsis {
            if (!Apocalipsis.instance){
                Apocalipsis.instance = new Apocalipsis('Soy apocalipsis el unico')
            }
            return Apocalipsis.instance;
        }

    }

    const apocalipsis = new Apocalipsis('Soy Apocalipsis... el unico')

})();