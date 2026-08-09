// const myname = prompt("what is your name?");
// const birthday = prompt("what is your birth date?");
// const birthmonth = prompt("what is your birth month?");
// const birthyear = prompt("what is your birth year?");
// const mycity = prompt("where are you from?");
// const mywork = prompt("what have you been working?");

// console.log(`${myname} is learning js from the scratch.
//         ${birthday} of ${birthmonth} ${birthyear} is my birth.
//         ${mycity} is my city.
//         ${mywork} is my work.`);

// //number
// console.log(10000);

// // string words is string
// console.log("hello there");

// // boolean is true or false
// console.log(34402 > 300);
// console.log(7690 > 10000);

// // null
// console.log(typeof null);
// // undefined
// console.log(typeof undefined);
// // nan
// console.log("hey" + 2026);
// console.log("navanesh" - 34);
// console.log(2500 + 5600);

// Finding BMI common formula
// BMI = weight [kgs] / (height * height) [m]
// Underweight: BMI below 18.5
// Healthy Weight: BMI 18.5 to 24.9
// Overweight: BMI 25.0 to 29.9
// Obesity: BMI 30.0 or greater

const weight = prompt("enter your weight:");
const height = prompt("enter your height:");

// BMI calculation
const bmi = weight / (height * height);

if (bmi < 18.5) {
  console.log("underweight");
  console.log(
    "If you are underweight focus on eating healthy high-calorie and protein-rich foods regularly.",
  );
} else if (bmi >= 18.5 && bmi < 24.9) {
  console.log("healthyweight");
  console.log(
    "A healthy weight means your body weight is balanced for your height and age- keep follow it ",
  );
} else if (bmi >= 25.0 && bmi < 29.9) {
  console.log("overweight");
  console.log(
    "If you are overweight, focus on eating a balanced diet and engaging in regular physical activity.",
  );
} else {
  console.log("obesity");
  console.log("don't eat junk food and oil items, do exercise regularly");
}
