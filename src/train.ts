//TASK ZM:
/*
Shunday function yozing, va bu function parametr
sifatida raqamlarni qabul qilsin. Bu function qabul qilingan
raqamlarni orqasiga o'girib qaytarsin
*/
function reverseInteger(num: number): number {
  return parseInt(num.toString().split("").reverse().join(""));
}

console.log(reverseInteger(123456789)); 

// TASK-ZL:
/*
Shunday function yozing, u parametrda berilgan stringni kebab casega otkazib qaytarsin. Bosh harflarni kichik harflarga ham otkazsin.
MASALAN: stringToKebab(“I love Kebab”) return “i-love-kebab”
*/
// function stringToKebab(str: string): string {
//   return str.toLowerCase().split(" ").filter(Boolean).join("-");
// }

// console.log(stringToKebab("I love Kebab"));
// console.log(stringToKebab("  Hello   World  "));

// TASK-ZK:
/*Shunday function yozing, u har soniyada bir marta consolega 1 dan 5 gacha bolgan raqamlarni chop etsin
 va 5 soniyadan keyin ishini toxtatsin.
*/
// function printNumbers() {
//   let num = 1;

//   const interval = setInterval(() => {
//     console.log(num);
//     if (num === 5) {
//       clearInterval(interval);
//     }
//     num++;
//   }, 1000);
// }

// printNumbers();
//TASK ZJ:
/*
Shunday function yozing, u berilgan array ichidagi
raqamlarni qiymatini hisoblab qaytarsin.
*/
// function reduceNestedArray(arr: any[]): number {
//   let sum = 0;

//   for (const item of arr) {
//     if (Array.isArray(item)) {
//       sum += reduceNestedArray(item);
//     } else if (typeof item === "number") {
//       sum += item;
//     }
//   }

//   return sum;
// }

// console.log(reduceNestedArray([1, [1, 2, [4]]]));
// console.log(reduceNestedArray([2, [3, [5, 1]], 4]));
// console.log(reduceNestedArray([]));

//TASK-ZH:
/*hunday function yozing, u berilgan array parametrni ichidagi eng katta raqamgacha tushib 
qolgan raqamlarni bir arrayda qaytarsin. 
MASALAN: findDisappearedNumbers([1, 3, 4, 7]) return [2, 5, 6]
*/
// function findDisappearedNumbers(arr: number[]): number[] {
//   const maxNum: number = Math.max(...arr);
//   const set = new Set(arr);
//   const result: number[] = [];

//   for (let i = 1; i <= maxNum; i++) {
//     if (!set.has(i)) {
//       result.push(i);
//     }
//   }

//   return result;
// }

// console.log(findDisappearedNumbers([1, 3, 4, 7]));

//TASK-ZG:
/*
Shunday function yozing, u berilgan string parametrni snake casega otkazib qaytarsin. 
*/

// function toSnakeCase(str: string) {
//   return str.toLowerCase().split(" ").join("_");
// }

// console.log(toSnakeCase("name should be a string"));

//TASK-ZF:
/*
Shunday function yozing, uni string parametri bolsin. String 
ichidagi har bir sozni bosh harflarini katta harf qilib qaytarsin lekin 1 yoki 2 harfdan iborat sozlarni esa oz holicha qoldirsin.
*/
// function capitalizeWords(str: string): string {
//   return str
//     .split(" ")
//     .map((word) => {
//       if (word.length <= 2) {
//         return word;
//       }
//       return word.charAt(0).toUpperCase() + word.slice(1);
//     })
//     .join(" ");
// }

// console.log(capitalizeWords("name should be a string"));
//TASK ZE
/*
Shunday function yozing, uniygona string parametri mavjud bo'lsin.
Bu function string tarkibidagi takrorlangan xarflarni olib tashlab qolgan
qiymatni qaytarsin.
*/
// function removeDuplicate(str: string): string {
//   const seen = new Set<string>();
//   let out = "";

//   for (const ch of str) {
//     if (!seen.has(ch)) {
//       seen.add(ch);
//       out += ch;
//     }
//   }

//   return out;
// }

// console.log(removeDuplicate("stringg")); // "string"
// console.log(removeDuplicate("bookkeeper")); // "bokepr"

//TASK ZD
/*
Shunday function yozing. Bu function o'ziga, parametr sifatida
birinchi oddiy number, keyin yagona array va uchinchi bo'lib oddiy number
qabul qilsin. Berilgan birinchi number parametr, arrayning tarkibida indeks bo'yicha hisoblanib,
shu aniqlangan indeksni uchinchi number parametr bilan alashtirib, natija sifatida
yangilangan arrayni qaytarsin.
*/
// function changeNumberInArray(
//   index: number,
//   arr: number[],
//   newValue: number
// ): number[] {
//   if (index < 0 || index >= arr.length) {
//     throw new Error("Indeks array chegarasidan tashqarida!");
//   }
//   const newArr = [...arr];
//   newArr[index] = newValue;
//   return newArr;
// }

// console.log(changeNumberInArray(1, [1, 3, 7, 2], 2));

//TASK ZC
/*
Selisy (°C) shkalasi bo'yicha raqam qabul qilib, uni
Ferenhayt (°F) shkalisaga o'zgaritib beradigan 
function yozing.
*/
// function celsiusToFahrenheit(celsius: number): number {
//   return (celsius * 9) / 5 + 32;
// }

// console.log(celsiusToFahrenheit(0));
// console.log(celsiusToFahrenheit(10));
// console.log(celsiusToFahrenheit(100));

//TASK-ZB:
/*
Shunday function yozing, 
uni 2 ta number parametri bolsin va berilgan sonlar 
orasidan random raqam return qilsin
*/
// function getRandomNumber(min: number, max: number): number {
//   if (min > max) throw new Error("min max dan katta bo‘lishi mumkin emas");

//   const array = new Uint32Array(1);
//   crypto.getRandomValues(array);

//   const range = BigInt(max - min + 1);
//   const rand = BigInt(array[0]) % range;

//   return Number(rand) + min;
// }

// console.log(getRandomNumber(5, 15));
// console.log(getRandomNumber(1, 100));

//TASK Z
/*
Shunday function yozing. Bu function sonlardan iborat array
qabul qilsin. Function'ning vazifasi array tarkibidagi juft
sonlarni topib ularni yig'disini qaytarsin.
*/
// function sumEvens(numbers: number[]): number {
//   let sum = 0;

//   for (let num of numbers) {
//     if (num % 2 === 0) {
//       sum += num;
//     }
//   }

//   return sum;
// }

// console.log(sumEvens([1, 2, 3, 4, 5, 6]));

//TASK Y
/*
Shunday function yozing, uni 2'ta array parametri bo'lsin.
Bu function ikkala arrayda ham ishtirok etgan bir xil
qiymatlarni yagona arrayga joylab qaytarsin.
*/
// function findIntersection<T>(arr1: T[], arr2: T[]): T[] {
//   const result: T[] = [];

//   for (let value of arr1) {
//     if (arr2.includes(value) && !result.includes(value)) {
//       result.push(value);
//     }
//   }

//   return result;
// }

// console.log(findIntersection([1, 2, 3, 4], [3, 4, 5, 6]));
//TASK X
/*
Shunday function yozing, uni object va string parametrlari bo'lsin.
Bu function, birinchi object parametri tarkibida, kalit sifatida ikkinchi string parametri
necha marotaba takrorlanganlini sanab qaytarsin.

Eslatma => Nested object'lar ham sanalsin
*/
// function countKeyOccurrences(
//   obj: Record<string, any>,
//   keyToFind: string
// ): number {
//   let count = 0;
//   const stack: any[] = [obj];

//   while (stack.length > 0) {
//     const current = stack.pop();

//     if (current && typeof current === "object" && !Array.isArray(current)) {
//       for (const key in current) {
//         if (key === keyToFind) {
//           count++;
//         }
//         if (typeof current[key] === "object" && current[key] !== null) {
//           stack.push(current[key]);
//         }
//       }
//     }
//   }

//   return count;
// }

// const data = {
//   name: "Ali",
//   info: {
//     age: 20,
//     name: "Vali",
//     address: {
//       name: "Toshkent",
//       zip: 100100,
//     },
//   },
//   other: {
//     contact: {
//       name: "Xasan",
//     },
//   },
// };

// console.log(countKeyOccurrences(data, "name"));

//TASK W
/*** 
 * Shunday function yozing, u o'ziga parametr sifatida
yagona array va number qabul qilsin. Siz tuzgan function
arrayni numberda berilgan uzunlikda kesib bo'laklarga
ajratgan holatida qaytarsin.
 ***/
// function chunkArray(arr: any[], size: number): any[][] {
//   const result = [];

//   for (let i = 0; i < arr.length; i += size) {
//     result.push(arr.slice(i, i + size));
//   }

//   return result;
// }
// console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3));
/*
  Traditional API
  Rest API
  GraphQL API
*/

// API
/*
 *Type =   Traditional API => HTMLForm || Rest API => JSON || GraphQL API => ?
 *Method = GET || POST
 *Structure = Header || Body
 */
/*VALIDATION:
  Frontend validation
  Beckend validation
  Database validation
*/
// - Naming standards =>
/*
    function, method, vairable, : CAMEL case
    class  : PASCAL
    folder : KEBAB
    css    : SNAKE
*/
//TASK V
/*
Shunday function yozing, uni string parametri bo'lsin.
Va bu function stringdagi har bir harfni o'zi bilan
necha marotaba taktorlanganligini ko'rsatuvchi object qaytarsin.
*/

// function countLetters(str: string) {
//   const result: any = {};

//   for (let char of str) {
//     if (result[char]) {
//       result[char]++;
//     } else {
//       result[char] = 1;
//     }
//   }

//   return result;
// }

// console.log(countLetters("hello"));
//TASK U
/* 
Shunday function tuzing, uni number parametri bo'lsin.
Va bu function berilgan parametrgacha, 0'dan boshlab
oraliqda nechta toq sonlar borligini aniqlab return qilsi.
*/
// function sumOdds(number: number) {
//   let count = 0;
//   for (let i = 0; i < number; i++) {
//     if (i % 2 !== 0) {
//       count++;
//     }
//   }
//   return count;
// }
// console.log(sumOdds(9));
// console.log(sumOdds(11));
//TASK T
/*
Shunday function tuzing, u sonlardan tashkil topgan 2'ta array qabul qilsin.
Va ikkala arraydagi sonlarni tartiblab bir arrayda qaytarsin.
*/
// function mergeSortedArrays(arr1: number[], arr2: number[]) {
//   const birlashgan = [];

//   for (let i = 0; i < arr1.length; i++) {
//     birlashgan.push(arr1[i]);
//   }

//   for (let i = 0; i < arr2.length; i++) {
//     birlashgan.push(arr2[i]);
//   }

//   return birlashgan.sort((a, b) => a - b);
// }

// console.log(mergeSortedArrays([0, 3, 4, 31], [4, 6, 30]));
//TASK-S:
/*
Shunday function yozing, u numberlardan tashkil topgan array qabul qilsin va osha numberlar orasidagi tushib qolgan sonni topib uni return qilsin
*/
// function findMissingNumber(arr: number[]): number | null {
//   if (arr.length === 0) return null;
//   arr.sort((a, b) => a - b);
//   for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i + 1] !== arr[i] + 1) {
//       return arr[i] + 1;
//     }
//   }
//   return null;
// }
// console.log(findMissingNumber([1, 2, 3, 5]));
// console.log(findMissingNumber([10, 11, 13]));
// console.log(findMissingNumber([7, 8, 9]));
// console.log(findMissingNumber([]));
// TASK R
/*
Shunday function yozing, u string parametrga ega bo'lsin.
Agar argument sifatida berilayotgan string, "1 + 2" bo'lsa,
string ichidagi sonlarin yig'indisni hisoblab, number holatida qaytarsin
*/
// function calculateSum(expression: string): number {
//   const cleaned = expression.replace(/\s/g, "");
//   const parts = cleaned.split("+");
//   let sum = 0;

//   for (let i = 0; i < parts.length; i++) {
//     const num = Number(parts[i]);
//     sum += num;
//   }

//   return sum;
// }

// console.log(calculateSum("1 + 2"));
// console.log(calculateSum(" 10 + 5 + 3 "));
// console.log(calculateSum("4+ 6+7"));
