const myArray:number[] = [1, 2, 3, 4, 5];
const nameArray:string[] = ['Alice', 'Bob', 'Charlie'];

const tempArray:(string|number|boolean)[] = ["vishwa","ekdvs",123,true];

// Tuple
const person: [string, number, boolean] = ['Alice', 30, true];

type personObj={
    name:string,
    age?:number, //using? to make age optional
    isAdmin:boolean
}

interface personInterface{
    name:string,
    age?:number,
    isAdmin:boolean
}

const muObj:personObj={
    name:"ekdvs",
    age:24,
    isAdmin:true
};

const muInterface:personInterface={
    name:"vishwa",
    isAdmin:false
};

console.log(muObj);
console.log(muInterface);