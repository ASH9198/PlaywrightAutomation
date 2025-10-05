/* While Loop Condition */

let x = 0;
let y = 10;

while(x != y){
    x += 1;
    console.log(2+"x"+x+"="+2*x);
}

/* do while Loop Condition */

let i = 0;
do{
    i += 1;
    console.log(2+"x"+i+"="+2*i);
}while( i != y);

/* For Loop Condition */

let k;
for(k=0;k<=10;k++){
    console.log(k);
}

/* break Statement */
for (let j = 0; j < 10; j++) {
  if (j === 3) { break; }
  console.log(j);
}

/* continue Statement */
for (let f = 1; f < 10; f++) {
  if (f === 3) { continue; }
  console.log(f);
}
