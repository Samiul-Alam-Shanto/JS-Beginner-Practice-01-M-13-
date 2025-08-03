// sol ---01
/*
const sentense =
  'the javascript is very hard but i am doing as the expectation';
let count = 0;
for (let i = 0; i <= sentense.length; i++) {
  if (sentense[i] === 'a') {
    count++;
  }
}
console.log(count);
*/

//sol-02-----
/*
const sentense = 'O Allah! The Almighty,forgive us,please.';

let count = 0;
for (let i = 0; i <= sentense.length; i++) {
  if (sentense[i] === 'a' || sentense[i] === 'A') {
    count++;
  }
}
console.log(count);
*/

//sol=03------
/*
let sentense = 'learning javascript is not so easy,u have to try your best';
let lowerSentese = sentense.toLowerCase();
let vowel = ['a', 'e', 'i', 'o', 'u'];
for (let v of vowel) {
  if (lowerSentese.includes(v)) {
    console.log('true');
  } else {
    console.log('false');
  }
}
*/
/*
let sentense = 'learning javascript is not so easy, have to try the best';
let lowerSentese = sentense.toLowerCase();
let vowel = ['a', 'e', 'i', 'o', 'u'];
let allVowelPresent = true;
for (let v of vowel) {
  if (!lowerSentese.includes(v)) {
    allVowelPresent = false;
    break;
  }
}
if (allVowelPresent) {
  console.log('All Vowel are present');
} else {
  console.log('All vowel are not present');
}
*/

//*sol-04------
/*
let sentense = 'xmen is the Xes moovies,yo man Xo Xo honey xx';
let newSentense = '';
if (sentense.includes('x') || sentense.includes('X')) {
  newSentense = sentense.replace(/x/g, 'y').replace(/X/g, 'Y');
}
console.log(newSentense);
*/

//*sol--05----

let sentense = 'You should be able to do it by your own.';
let capSentense = sentense.split(' '); //sting ke array banailam
let result = []; //for of er result ke abar array te dhorar jonno eta nisi
for (let word of capSentense) {
  let finalSentence = word[0].toUpperCase() + word.slice(1); //each word er 1st letter mane 0 index ke capital kore baki word gular sathe add kore dicchi
  result.push(finalSentence); //ogulake array  te store kortesi
}
console.log(result.join(' ')); //array ke abr string e nilam
