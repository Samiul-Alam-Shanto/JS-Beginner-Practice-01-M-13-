for (let i = 1; i <= 100; i++) {
  console.log(i);
  if (Math.sqrt(i) % 1 === 0) {
    break;
  }
}
for (let i = 1; i <= 100; i++) {
  console.log(i);
  if (Number.isInteger(Math.sqrt(i))) {
    break;
  }
}
