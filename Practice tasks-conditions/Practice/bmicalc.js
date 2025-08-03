const weight = 80;
const height = 1.6;

const BMI = weight / height ** 2;

if (BMI < 18.5) {
  console.log("You are underweight");
} else if (BMI >= 18.5 && BMI <= 24.9) {
  console.log("You are Normal");
} else if (BMI >= 25 && BMI <= 29.9) {
  console.log("You are overwight");
} else {
  console.log("you are obese");
}
