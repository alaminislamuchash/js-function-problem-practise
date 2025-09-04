/* 2.	একটি ফাংশন লেখো যেটা সংখ্যা ৩ দিয়ে বিভাজ্য হলে “Fizz”, ৫ দিয়ে বিভাজ্য হলে “Buzz”, আর উভয় দিয়ে বিভাজ্য হলে “FizzBuzz” রিটার্ন করবে */
function number(a) {
  if (a % 3 == 0) {
    const alamin = "Fizz";
    return alamin;
  } else if (a % 5 == 0) {
    const colom = "Buzz";
    return colom;
  } else if (a % 3 == 0 && a % 5 == 0) {
    const khata = "FizzBuzz";
    return khata;
  }
}
const value = number(20);
console.log(value);
