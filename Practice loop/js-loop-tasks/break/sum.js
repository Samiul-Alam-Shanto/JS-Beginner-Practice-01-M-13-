let n = 1;
let sum = 0;
while (n <= 100) {
  console.log(n);
  sum += n;
  n++;
  if (sum >= 100) {
    break;
  }
  console.log('sum:', sum);
}
