/* if condition statement */

const flag = true;
if(flag){
    console.log("passed");
}

/* if else condition statement */

let boolValue = false;
if(boolValue){
    console.log("passed");
}
else{
    console.log("failed");
}

/* if else ladder condition statement */

let xValue = 10;
if(xValue == 5){
    console.log("failed");
}
else if(xValue == 10){
    console.log(xValue);
}
else{
    console.log("failed");
}

/* Switch Statement */

let yValue = 5;
console.log(typeof yValue);
switch(yValue){

    case 1:
        console.log("yValue = "+yValue);
        break;
    case 2:
        console.log("yValue = "+yValue);
        break;
    case 5:
        console.log("yValue = "+yValue);
        break;
    default:
        console.log("we don't have yValue!");
}

/* Terenary Statement */

let age = 17;

let text = (age>=18) ? "Major" : "Minor";
console.log("Age of the person is "+age+" and he/she is "+text);

