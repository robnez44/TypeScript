(() => {

    interface Client {
        name: string;
        age?: number;
        address: Address;
        getFullAddress (id: string):void;
    }

    interface Address {
        id: number;
        zip: string;
        city: string;
        
    }

    const client: Client = {
        name: 'Luis',
        age: 25,
        address: {
            id: 125,
            zip: '101110',
            city: 'Tokyo'
        },
        getFullAddress(id: string) {
            return this.address.city;
        },
    }

    const client2: Client = {
        name: 'Melissa',
        age: 30,
        address: {
            city: 'Nagasaki',
            id: 120,
            zip: '10324'
        },
         getFullAddress(id: string) {
            return this.address.city;
        },
    }

    


})();