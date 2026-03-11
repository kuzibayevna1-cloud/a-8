//Numbers and Number methods
let num = 1_000_000
//Rounding - yaxlitlash
let myNum = 4.9
console.log(Math.floor(myNum)); // pastga qarab yaxlitlaydi

console.log(Math.round(myNum)); // normal yaxlitlash

console.log(Math.ceil(myNum)); // yuqoriga qarab yaxlitlash

console.log(Math.trunc(myNum)); // nuqtadan keyingi qismni olib tashlaydi

let newNum = 12.4769103628 // yaxlitlaydi va qirib oladi
console.log(newNum.toFixed(1));

//NaN : not a number - son emas
//isNaN - son emasmi?
console.log(NaN == NaN); // string , 1n , true
console.log(isFinite(Infinity));

console.log(parseInt('100rem')); //butun songa o'girish
console.log(parseFloat('12.5em')); // qoldiqli | haqiqiy songa o'giradi

//max
console.log(Math.max(1, 2, 3, 4, 5, 6, 7, 8));
//min
console.log(Math.min(1, 2, 3, 4, 5, 6, 7, 8, -1));
//pow - sonni darajaga ko'taradi
console.log(Math.pow(2, 10));
console.log(2 ** 10);
//abs - absolute qiymat
console.log(Math.abs(-345));

//Random
const randomNumberOne = Math.round(Math.random() * 1000);
console.log(randomNumberOne);


let x = 9.656;
x.toPrecision();
x.toPrecision(2);
x.toPrecision(4);
x.toPrecision(6);

let x = 123;
x.valueOf();
(123).valueOf();
(100 + 23).valueOf();


