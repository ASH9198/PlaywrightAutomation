/* Strings in Javascript */

let day = 'tuesday '
// length of the String
console.log(day.length)  //8

// get sub string
let subDay = day.slice(0,4)
console.log(subDay)

// get the charecter at the given index
console.log(day[1]) //u

// Split the string into two or more
//tue   day 
let splitDay =day.split("s")
console.log(splitDay[1].length)
console.log(splitDay[1].trim().length)

// Convert the String into Numerical/Intergers
let date = '23'
let nextDate = '27'
let diff = parseInt(nextDate) - parseInt(date)
console.log(diff)

// Convert to String
diff.toString()


// To identify the same word repeated multiple times
let newQuote =day+ "is Funday day"
console.log(newQuote)
let val =newQuote.indexOf("day",5)
console.log(val)
//tuesday is Funday  
let count = 0
let value =newQuote.indexOf("day")
while(value!== -1)
{
    count++ //2
    value =newQuote.indexOf("day",value+1)

}
console.log(count)
