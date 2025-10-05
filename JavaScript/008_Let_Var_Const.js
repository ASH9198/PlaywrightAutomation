/* Var Scope */
// Var - declared at Global, Function
// Let - declared at Global, Block level
// const - declared are Global and Block level; but cannot re initialized

// var carName = "TATA";

// if(1==1){
//     var carName = "Maruti";
// }

// function cars(a,b){
//     var carName = "Kia";
//     console.log(carName)
// }

// console.log(carName);

let carName = "TATA";

if(1==1){
    let carName = "Maruti";
}

function cars(){
    let carName = "Kia";
    console.log(carName)
}

console.log(carName);
