// ---- Part 1: Basics ----
let name = prompt("What is your name?");
let age = parseInt(prompt("Enter your age:"));

let message = "";
if (age >= 18) {
  message = name + ", you are eligible to vote ✅";
} else {
  message = name + ", you are too young to vote ❌";
}
document.getElementById("output1").innerText = message;

// ---- Part 2: Functions ----
function calculateTotal(price, quantity) {
  return price * quantity;
}

let total = calculateTotal(200, 3);
document.getElementById("output2").innerText = "Total cost: Ksh " + total;

// ---- Part 3: Loops ----
let list = document.getElementById("numberList");
for (let i = 1; i <= 10; i++) {
  let li = document.createElement("li");
  li.innerText = "Number: " + i;
  list.appendChild(li);
}

// ---- Part 4: DOM Manipulation ----
document.getElementById("colorBtn").addEventListener("click", function () {
  let text = document.getElementById("text");
  if (text.style.color === "red") {
    text.style.color = "black";
  } else {
    text.style.color = "red";
  }
});
