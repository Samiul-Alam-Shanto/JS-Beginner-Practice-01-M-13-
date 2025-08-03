const ticketFare = 800;
var age = 41;
var student = false;
if (age < 10) {
  console.log('You can travel for FREE');
} else if (student) {
  const discountAmount = (ticketFare * 50) / 100;
  const payAmount = ticketFare - discountAmount;
  console.log('You got 50% discount');
  console.log(payAmount);
} else if (age >= 60) {
  const discountAmount = (ticketFare * 15) / 100;
  const payAmount = ticketFare - discountAmount;
  console.log('You got 15% discount');
  console.log(payAmount);
} else {
  console.log(ticketFare);
}
