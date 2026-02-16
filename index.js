let arr = [1, 3, 4, 2, "rahul", 2, 533, "her"];

const newArr = arr.filter((elem) => typeof elem != "number");

console.log(newArr);

let sentance = "hello i am rahul swain";

function reverseThes(sentance) {
  return sentance
    .split(" ")
    .map((elem) => elem.split("").reverse().join(""))
    .join(" ");
}

let nar = reverseThes(sentance);
console.log(nar);
