function oddeven(a) {
  if (a % 2 == 0) {
    const number = "This is even number";
    return number;
  } else if (a % 2 == 1) {
    const number = "This is odd number";
    return number;
  }
}
const value = oddeven(2);
console.log(value);
