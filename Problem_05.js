/* একটা সংখ্যা নাও।
•	যদি সংখ্যা জোড় (even) হয় → তাকে ২ দিয়ে ভাগ করবে।
•	যদি সংখ্যা বিজোড় (odd) হয় → তাকে ২ দিয়ে গুণ করবে  */

function evenodd(a) {
  if (a % 2 == 0) {
    const number = a / 2;
    return number;
  } else if (a % 2 == 1) {
    const number1 = a * 2;
    return number1;
  }
}
const a = evenodd(23);
console.log(a);
