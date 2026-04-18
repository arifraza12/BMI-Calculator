
var weight = prompt("Enter your weight in KG:");
var height = prompt("Enter your height in meters:");


weight = parseFloat(weight);
height = parseFloat(height);


var bmi = weight / (height * height);


console.log("Your BMI is: " + bmi);


alert("Your BMI is: " + bmi);


if (bmi < 18.5) {
    alert("You are Underweight");
    console.log("Category: Underweight");
}
else if (bmi >= 18.5 && bmi < 24.9) {
    alert("You are Normal weight");
    console.log("Category: Normal weight");
}
else if (bmi >= 25 && bmi < 29.9) {
    alert("You are Overweight");
    console.log("Category: Overweight");
}
else {
    alert("You are Obese");
    console.log("Category: Obese");
}