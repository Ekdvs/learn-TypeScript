import type { test } from "./our-types.js";
import type { usertype } from "./our-types.js";



let fname : string = 'Vishwa';
let lname : string = "Sampath";
let fullname : string = `My full name is: ${fname} ${lname}`;
console.log(fullname);

let userRole :usertype;
userRole = 'admin';

let message : string = (userRole === 'admin') ? 'Welcome, Admin User!' : 'Welcome, Regular User!';
console.log(message);

let sampleVar : test;
sampleVar = true;
console.log(`sampleVar as string: ${sampleVar}`);