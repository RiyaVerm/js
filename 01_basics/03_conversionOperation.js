let score = "33aa"

console.log(typeof score) 
console.log(typeof(score))

let valueInNumber = Number(score)

console.log(typeof valueInNumber) //number
console.log(valueInNumber) //NaN => Not a Number

//"33" => 33
//"33aa" => NaN
//true => 1; false => 0
//null => 0
//undefined => NaN

let isLoggedIn = "riya"

let booleanIsLoggedIn = Boolean(isLoggedIn)

console.log(booleanIsLoggedIn) //true

// "" => false
// "riya" => true
// 0 => false; 1 => true
// null => false
// undefined => false

let someNumber = 3

let stringNumber = String(someNumber)

console.log(stringNumber) //"3"
console.log(typeof stringNumber) //string