/* 1.	এমন একটি ফাংশন লেখো যেটা সংখ্যাকে চেক করবে পজিটিভ হলে ৫ যোগ করবে, নেগেটিভ হলে ৫ বাদ দেবে */
function addnumber(a) {
  if (a > 0) {
    const number = a + 5;
    return number;
  } else if (a < 0) {
    const number = a - 5;
    return number;
  }
}
const value = addnumber(100);
console.log(value);
