let firstNames = ["Ali", "Bilal"];
let lastNames = ["Raza", "Khan"];

for (let i = 0; i < firstNames.length; i++) {
    for (let j = 0; j < lastNames.length; j++) {
        console.log(firstNames[i] + " " + lastNames[j]);
    }
}
// TASK 21: Changing Case


let city = prompt("Enter your city or course name:");

console.log("Uppercase: " + city.toUpperCase());
console.log("Lowercase: " + city.toLowerCase());
// TASK 22: String Length and Slice
let productCode = "JavaScript";

console.log("Total Length: " + productCode.length);
console.log("First 4 Characters: " + productCode.slice(0, 4));
// TASK 23: Finding Segments (indexOf)
let sentence = "I am learning JavaScript programming.";

let searchWord = sentence.indexOf("JavaScript");

if (searchWord !== -1) {
    console.log("JavaScript found at index: " + searchWord);
} else {
    console.log("Not found");
}
// TASK 24: Finding Characters (charAt)
let name = "JavaScript";

let middleIndex = Math.floor(name.length / 2);

console.log("First Character: " + name.charAt(0));
console.log("Middle Character: " + name.charAt(middleIndex));
console.log("Last Character: " + name.charAt(name.length - 1));

// TASK 25: Replacing Characters
let message = "This is a bad day. Bad weather too.";

let replaceOne = message.replace("bad", "good");
let replaceAll = message.replaceAll("bad", "good");

console.log("Original: " + message);
console.log("Replace: " + replaceOne);
console.log("Replace All: " + replaceAll);
// Mini-Assignment A: Text & Name Formatter

// javascript

// TEXT & NAME FORMATTER
let userName = prompt("Enter your full name:");

// Remove extra spaces
userName = userName.trim().replace(/\s+/g, " ");

// Convert name into proper casing
userName = userName
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// Check forbidden word
let forbiddenWord = "spam";

if (userName.toLowerCase().includes(forbiddenWord)) {
    userName = userName.replace(/spam/gi, "***");
}
console.log("Clean Name: " + userName);
alert("Your Formatted Name: " + userName);
// Part 2: Numbers, Math & Randomness (Chapters 26–30) 
// TASK 26: Rounding Numbers
let numbers = [4.6, 4.2, -2.5];

numbers.forEach(function(num) {
    console.log("Original Number: " + num);
    console.log("Math.round(): " + Math.round(num));
    console.log("Math.floor(): " + Math.floor(num));
    console.log("Math.ceil(): " + Math.ceil(num));
});
// TASK 27: Generating Random Numbers

let dice = Math.floor(Math.random() * 6) + 1;

console.log("Dice Number: " + dice);

// Random OTP: 1 to 100
let otp = Math.floor(Math.random() * 100) + 1;

console.log("Random OTP: " + otp);
// TASK 28: parseInt and parseFloat

let value1 = "45";
let value2 = "19.99";

let integerValue = parseInt(value1);
let decimalValue = parseFloat(value2);

console.log("Integer: " + integerValue);
console.log("Decimal: " + decimalValue);

console.log("Addition: " + (integerValue + decimalValue));
// TASK 29: Strings to Numbers and Numbers to Strings

let numberString = "120";

let convertedNumber = Number(numberString);

console.log("Value: " + convertedNumber);
console.log("Type: " + typeof convertedNumber);

let originalNumber = 120;

let convertedString = originalNumber.toString();

console.log("Value: " + convertedString);
console.log("Type: " + typeof convertedString);
// TASK 30: Controlling Decimal Length
let bill = 123.45678;

let finalBill = bill.toFixed(2);

console.log("Original Bill: " + bill);
console.log("Final Bill: " + finalBill);
console.log("Type: " + typeof finalBill);
// Mini-Assignment B: Billing & Lucky Draw Helper

// javascript
// BILLING & LUCKY DRAW HELPER

let itemPrice = prompt("Enter item price:");
let quantity = prompt("Enter quantity:");

// Convert strings into numbers
itemPrice = Number(itemPrice);
quantity = Number(quantity);

// Check valid input
if (
    !Number.isFinite(itemPrice) ||
    !Number.isInteger(quantity) ||
    itemPrice <= 0 ||
    quantity <= 0
) {
    alert("Please enter valid price and quantity.");
} else {

    // Calculate subtotal
    let subtotal = itemPrice * quantity;

    // Apply 10% discount
    let discount = subtotal * 0.10;

    let afterDiscount = subtotal - discount;

    // Apply 5% tax
    let tax = afterDiscount * 0.05;

    // Final total
    let total = afterDiscount + tax;

    // Lucky coupon number (1 to 10)
    let luckyCoupon = Math.floor(Math.random() * 10) + 1;

    // Display bill
    console.log("Subtotal: " + subtotal.toFixed(2));
    console.log("Discount: " + discount.toFixed(2));
    console.log("Tax: " + tax.toFixed(2));
    console.log("Final Total: " + total.toFixed(2));
    console.log("Lucky Coupon: " + luckyCoupon);

    alert(
        "BILL SUMMARY\n" +
        "Subtotal: " + subtotal.toFixed(2) + "\n" +
        "Discount: " + discount.toFixed(2) + "\n" +
        "Tax: " + tax.toFixed(2) + "\n" +
        "Final Total: " + total.toFixed(2) + "\n" +
        "Lucky Coupon: " + luckyCoupon
    );
}
// Part 3: Dates & Times (Chapters 31–34)

// javascript
// TASK 31: Getting Current Date and Time
let currentDate = new Date();

console.log("Current Date & Time: " + currentDate);
alert(currentDate);
// TASK 32: Extracting Date and Time Parts
let today = new Date();

let year = today.getFullYear();
let month = today.getMonth() + 1;
let day = today.getDay();
let date = today.getDate();
let hours = today.getHours();
let minutes = today.getMinutes();

console.log("Year: " + year);
console.log("Month: " + month);
console.log("Day of Week: " + day);
console.log("Date: " + date);
console.log("Hours: " + hours);
console.log("Minutes: " + minutes);

// TASK 33: Specifying Date and Time
let eventDate = new Date("December 25, 2026");

console.log("Event Date: " + eventDate);

// Difference in milliseconds
let currentTime = new Date();

let difference = eventDate.getTime() - currentTime.getTime();

console.log("Difference in Milliseconds: " + difference);

// Difference in days
let differenceDays = Math.ceil(
    difference / (1000 * 60 * 60 * 24)
);

console.log("Difference in Days: " + differenceDays);

// TASK 34: Changing Date and Time
let myDate = new Date();

console.log("Original Date: " + myDate);

myDate.setFullYear(2027);
myDate.setMonth(5);
myDate.setDate(15);

console.log("Updated Date: " + myDate);
// Mini-Assignment C: Event Reminder Date Builder

// javascript
// EVENT REMINDER DATE BUILDER
let eventMonth = Number(prompt("Enter event month (1-12):"));
let eventDay = Number(prompt("Enter event day (1-31):"));

let currentYear = new Date().getFullYear();

if (
    !Number.isInteger(eventMonth) ||
    !Number.isInteger(eventDay) ||
    eventMonth < 1 ||
    eventMonth > 12 ||
    eventDay < 1 ||
    eventDay > 31
) {
    alert("Invalid date!");
} else {

    // Create event date
    let event = new Date(
        currentYear,
        eventMonth - 1,
        eventDay
    );

    // Validate actual calendar date
    if (
        event.getFullYear() !== currentYear ||
        event.getMonth() !== eventMonth - 1 ||
        event.getDate() !== eventDay
    ) {
        alert("This date does not exist!");
    } else {

        // Format date
        let formattedYear = event.getFullYear();
        let formattedMonth = String(
            event.getMonth() + 1
        ).padStart(2, "0");

        let formattedDay = String(
            event.getDate()
        ).padStart(2, "0");

        let summary =
            formattedYear + "-" +
            formattedMonth + "-" +
            formattedDay;

        console.log("Event Date: " + summary);

        alert("Event Date: " + summary);
    }
}
// Part 4: Functions & Switch Statements (Chapters 35–40)

// javascript
// TASK 35: Basic Function
function greetStudent() {
    console.log("Welcome to JavaScript Learning!");
}

greetStudent();
// TASK 36: Passing Data to Functions
function calculateArea(width, height) {

    let area = width * height;

    console.log("Area: " + area);
}

calculateArea(10, 5);
// TASK 37: Returning Data from Functions
function applyDiscount(price, discountPercent) {

    let discount = price * discountPercent / 100;

    let finalPrice = price - discount;

    return finalPrice;
}

let result = applyDiscount(1000, 20);

console.log("Final Price: " + result);
// TASK 38: Local vs Global Variables
let globalVariable = "I am Global";

function testScope() {

    let localVariable = "I am Local";

    console.log(globalVariable);
    console.log(localVariable);
}

testScope();

console.log(globalVariable);

// This will cause ReferenceError:
// console.log(localVariable);

// TASK 39: Switch Statement


let dayNumber = 3;

switch (dayNumber) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;
}

// TASK 40: Switch with Default
let grade = "B";

switch (grade) {

    case "A":
        console.log("Excellent!");
        break;

    case "B":
        console.log("Very Good!");
        break;

    case "C":
        console.log("Good!");
        break;

    case "D":
        console.log("Need Improvement!");
        break;

    default:
        console.log("Invalid Grade!");
}
// Mini-Assignment D: Student Result & Grading Utility

// javascript


// STUDENT RESULT & GRADING UTILITY

// Function 1: Calculate Total Marks
function calculateTotal(mark1, mark2, mark3) {

    let total = mark1 + mark2 + mark3;

    return total;
}


// Function 2: Calculate Percentage
function calculatePercentage(total, maximumMarks) {

    let percentage = (total / maximumMarks) * 100;

    return percentage;
}


// Function 3: Find Grade
function calculateGrade(percentage) {

    let grade;

    if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    return grade;
}


// Function 4: Grade Remarks using Switch
function getRemark(grade) {

    switch (grade) {

        case "A":
            return "Excellent Performance!";

        case "B":
            return "Very Good Performance!";

        case "C":
            return "Good Performance!";

        case "D":
            return "You Passed. Work Hard!";

        case "F":
            return "Failed. Better Luck Next Time!";

        default:
            return "Invalid Grade!";
    }
}
// USER INPUT

let studentName = prompt("Enter Student Name:");

let marks1 = Number(prompt("Enter English Marks:"));
let marks2 = Number(prompt("Enter Computer Marks:"));
let marks3 = Number(prompt("Enter Math Marks:"));

// VALIDATION
if (
    !studentName ||
    !Number.isFinite(marks1) ||
    !Number.isFinite(marks2) ||
    !Number.isFinite(marks3) ||
    marks1 < 0 || marks1 > 100 ||
    marks2 < 0 || marks2 > 100 ||
    marks3 < 0 || marks3 > 100
) {

    alert("Please enter valid student information and marks!");

} else {

    // Calculate result
    let totalMarks = calculateTotal(
        marks1,
        marks2,
        marks3
    );

    let percentage = calculatePercentage(
        totalMarks,
        300
    );

    let finalGrade = calculateGrade(percentage);

    let remark = getRemark(finalGrade);

    console.log("===== STUDENT RESULT =====");

    console.log("Student Name: " + studentName);

    console.log("English: " + marks1);
    console.log("Computer: " + marks2);
    console.log("Math: " + marks3);

    console.log("Total Marks: " + totalMarks + "/300");

    console.log("Percentage: " + percentage.toFixed(2) + "%");

    console.log("Grade: " + finalGrade);

    console.log("Remark: " + remark);

    alert(
        "STUDENT RESULT\n\n" +
        "Name: " + studentName + "\n" +
        "Total: " + totalMarks + "/300\n" +
        "Percentage: " + percentage.toFixed(2) + "%\n" +
        "Grade: " + finalGrade + "\n" +
        "Remark: " + remark
    );
}