var num1 = 60;
var num2 = 45;
var result;

if (num1 > num2) {
  result = 2 * num1;
} else {
  result = num1 + num2;
}
console.log(result);

// ternary code

num1 > num2 ? (result = 2 * num1) : (result = num1 + num2);
console.log(result);
