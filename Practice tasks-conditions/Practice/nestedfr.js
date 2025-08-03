const myScore = 90;
const frScore = 85;
if (myScore > 80) {
  if (frScore > 80) {
    console.log('We go for a launch');
  } else if (frScore < 80 && frScore >= 60) {
    console.log('Good luck for Next time');
  } else if (frScore < 60 && frScore >= 40) {
    console.log("I won't see his msg");
  } else if (frScore < 40) {
    console.log('I will block him');
  }
} else {
  console.log('I will go home & sleep');
}
