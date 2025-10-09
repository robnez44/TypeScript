(() => {

    class Avenger {
        constructor(
            public name: string, 
            public realName: string,
        ){
            // console.log('Constructor Avenger llamado!')
        }

        protected getFullName(){
            return `${this.name} ${this.realName}`
        }

    }

    class XMen extends Avenger {
        
        constructor(
            name: string,
            realName: string,
            public isMutant: boolean
        ) {
            super(name, realName);
            // console.log('Constructor XMen llamado')
        }

        get fullName(){
            return `${this.name} - ${this.realName}`;
        }

        set fullName(name: string){
            this.name = name;
        }

        getFullNameDesdeXMen(){
            console.log(super.getFullName() )
        }


    }

    const wolwerine = new XMen('Wolwerine', 'Logan', true);
    
    wolwerine.fullName = 'Luis';
    // console.log(wolwerine.fullName);

    // wolwerine.getFullNameDesdeXMen()

})();