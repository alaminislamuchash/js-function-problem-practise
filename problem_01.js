/*চারটি সংখ্যা ইনপুট নিয়ে তাদের গুনফল রিটার্ন করার প্রোগ্রাম */
function inputnumber(number1, number2, number3, number4) {
  const total = number1 * number2 * number3 * number4;
  return total;
}
const number1 = 10;
const number2 = 20;
const number3 = 30;
const number4 = 40;
const totalresult = inputnumber(number1, number2, number3, number4);
console.log(
  "charti shonkha input niye tader gonfol ber korle tader total result hobe:" +
    totalresult
);
