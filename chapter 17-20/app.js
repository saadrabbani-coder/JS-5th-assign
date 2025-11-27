document.writeln("Question 1 <br>")
var a = [[], []]
document.writeln(`${a} <br><br>`)

document.writeln("Question 2 <br>")
var b = [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 0, 1]]
for (var i = 0; i < b.length; i++) {
    document.writeln(`${b[i]} <br>`)
}
document.writeln(`<br>`)

document.writeln("Question 3 <br>")
for (var i = 1; i <= 10; i++) {
    document.writeln(`${i} <br>`)
}
document.writeln(`<br>`)

document.writeln("Question 4 <br>")
var tableNumber = +prompt("Enter a number to show it's multiplication table:")
var count = +prompt("Enter length multiplication table:")
document.writeln(`Multiplication table of ${tableNumber} <br>`)
document.writeln(`Length ${count} <br>`)
for (var i = 1; i <= count; i++) {
    document.writeln(`${tableNumber} x ${i} = ${tableNumber * i} <br>`)
}
document.writeln(`<br>`)

document.writeln("Question 5 <br>")
var fruits = ["apple", "banana", "mango", "orange", "strawberry"]
for (var i = 0; i < fruits.length; i++) {
    document.writeln(`${fruits[i]} <br>`)
}
for (var i = 0; i < fruits.length; i++) {
    document.writeln(`Element at index ${i} is ${fruits[i]} <br>`)
}
document.writeln(`<br>`)

document.writeln("Question 6 <br>")
document.writeln("<b>Counting:</b> <br>")
for (var i = 1; i <= 15; i++) {
    document.writeln(`${i},`)
}
document.writeln(`<br>`)
document.writeln("<b>Reverse counting:</b> <br>")
for (var i = 10; i >= 1; i--) {
    document.writeln(`${i},`)
}
document.writeln(`<br>`)
document.writeln("<b>Even :</b> <br>")
for (var i = 0; i <= 20; i++) {
    if (i % 2 == 0) {
        document.writeln(`${i},`)
    }
}
document.writeln(`<br>`)
document.writeln("<b>Odd :</b> <br>")
for (var i = 0; i <= 20; i++) {
    if (i % 2 == 1) {
        document.writeln(`${i},`)
    }
}
document.writeln(`<br>`)
document.writeln("<b>Series :</b> <br>")
for (var i = 1; i <= 20; i++) {
    if (i % 2 == 0) {
        document.writeln(`${i}k,`)
    }
}
document.writeln(`<br>`)

document.writeln("Question 7 <br>")
var items = ["cake", "apple pie", "cookie", "chips", "patties"]
var input = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?")
var found = false;
for (var i = 0; i < items.length; i++) {
    if (input === items[i]) {
        document.writeln(`${items[i]} is <b>available</b> at index ${i} in our bakery <br>`)
        found = true;
        break
    }
}
if (found != true) {
    document.writeln(`We are sorry. ${input} is <b>not available</b> in our bakery <br>`)
}
document.writeln(`<br>`)

document.writeln("Question 8-9 <br>")
var num = [24, 53, 78, 91, 12]
var max = num[0]
var min = num[0]
for (var i = 0; i < num.length; i++){
    if (max < num[i]){
            max = num[i]
    }
    if (min > num[i]){
            min = num[i]
    } 
}
document.writeln(`Array items: ${num} <br>`)
document.writeln(`The largest number is ${max} <br>`)
document.writeln(`The smallest number is ${min} <br>`)

document.writeln("Question 10 <br>")
for (var i = 1; i <= 100; i++){
    if (i % 5 == 0){
        document.writeln(`${i},`)
    }
}