interface Person {
    firtName: string;
    lastName: string;
    age: number;
    address: {
    postalCode: string;
    city: string;
};

}

//An interface defines the shape of an object.

const Erikaman: Person= {
firtName: 'Tony',
lastName: 'Stark',
age: 45,
address: {
    postalCode: 'ABC123',
    city: 'New York'
},
};

//Erikaman.firtName = 'Peter';
//Erikaman.lastName = 'Parker';
//console.log(Erikaman);
console.log(Erikaman);
const spiderman: Person= {
    firtName: "",
    lastName: "",
    age: 0
}
