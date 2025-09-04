/* একটি ফাংশনের ভেতর addaverageFournumber(a,b,c,d) চারটি সংখ্যার গড় বের করার প্রোগ্রাম */
function addaverageFournumber(a, b, c, d) {
  const average = a / b / c / d;
  return average;
}
const a = 10;
const b = 10;
const c = 15;
const d = 20;
const totalaverage = addaverageFournumber(a, b, c, d);
console.log(totalaverage);
