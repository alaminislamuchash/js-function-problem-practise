/* একটা ফাংশন বানাও maxOfFour(a, b, c, d) → চারটা সংখ্যার মধ্যে সবচেয়ে বড় সংখ্যা বের করবে */
function addnumber(a, b, c, d) {
  if (a > d) {
    const number1 = "a is big";
    return number1;
  } else if (b > d) {
    const number2 = "b is big";
    return number2;
  } else if (c > d) {
    const number3 = "c is big";
    return number3;
  } else {
    const number4 = "d is big";
    return number4;
  }
}
const a = 3;
const b = 2;
const c = 0;
const d = 5;
const result = addnumber(a, b, c, d);
console.log(result);
