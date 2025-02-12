function welcome(data, num) {
    console.log("Welcome to my site " + data);
    if (num > 17) {
        console.log(data + " is allowed to vote.");
    } else {
        console.log(data + " is NOT allowed to vote.");
    }
}

welcome("James", 22);

function calVAT(cost) {
    let newcost = cost * .2;
    return newcost;
}

let costprice = 120;
let newprice = calVAT(costprice);

let total = costprice + newprice;
console.log("£" + total);

let ecalvat = function (para1, para2) {
    let vat = para1 * para2;
    let res = Math.floor(vat + para1);
    return res;
};

console.log("New price with VAT added: £" + ecalvat(120, .2));

let acalvat = (d1, d2) => {
    let vat_total = d1 * d2;
    let result = Math.floor(vat_total + d1);
    return result;
}

console.log("New price using arrow function expression £" + acalvat(109, .2));

const calBut = document.getElementById("calButton");
const calNum = document.getElementById("vatData");
const resultArea = document.getElementById("resultArea");

calBut.addEventListener("click", () => {
    let num = parseFloat(calNum.value);

    if (isNaN(num) || num === "") {
        resultArea.textContent = "Please enter a valid number.";
    } else {
        let cal = acalvat(num, 0.2);
        resultArea.textContent = `New price with VAT: £${cal}`;
    }

    calNum.value = '';
});