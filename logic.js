console.log(45 > 40);
console.log(45 == 44);
console.log(99 != 100);
console.log(99 < 100);
console.log(90 >= 100);

let a = 0;
let b = false;

console.log(a == b);
console.log(a === b);

let curr_yr = new Date().getFullYear();
console.log(curr_yr);

document.getElementById("current-year").textContent = `Current Year is: ${curr_yr}`;


if (curr_yr > 2022) {
    console.log("We are in a year after 2022");
}

let user_role = "admin";

if (user_role === "member") {
    console.log("User has member rights.");
    document.getElementById("user-access").textContent = "User info: User has member rights.";
} else {
    console.log("User is admin, give them ALL access.");
    document.getElementById("user-access").textContent = "User info: User is admin, give them ALL access.";
}
let myage = 17;
let myaccess = (myage > 18) ? true : false;
console.log(myaccess);
