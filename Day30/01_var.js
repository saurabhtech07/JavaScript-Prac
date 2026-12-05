const accountId = 12;
let accountEmail = "saurabh@gmail.com"
var accountPassword = "12345"
accountCity = "Mumbai"
let accountState;

// accountId = 14; // cannot reassign because it is a constant

// console.log(accountId);


 /*
Prefer not to use var because it is function 
scoped and can be reassigned. Use let and const instead.
*/

accountEmail = "abc@gmail.com"
accountPassword = "67890"
accountCity = "Pune"

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

 