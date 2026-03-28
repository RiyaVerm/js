const accountId = 67849993
let accountEmail = "vggbf@gmail.com"
var accountPassword = "1234"
let accountState


/*
Prefer not to use var
beacuse of functional scope and block scope
*/
accountCity = "Pune"

// accountId = 2  //not allowed

accountEmail = "rv@gmail.com"
accountPassword = "4321"
accountCity = "Mumbai"

console.log(accountId)
console.table([accountEmail, accountPassword, accountCity, accountState])
