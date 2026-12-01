console.log('скрипт потдключен');

const fullName = 'Егорова Анастасия';

const group = 'ИС-2к-25';

let pagesCount = 5;

const isStudent = true;

console.log('имя' + fullName);

console.log(`Группа: ${group}, страница на сайте: ${pagesCount}`);

pagesCount = pagesCount +1;

console.log(`Поле доралботки страницы: ${pagesCount}`);

console.log('Студент:', isStudent);
 //Uncaught TypeError: Assignment to constant variable.

//2 задане//

console.log(typeof 42);
console.log(typeof 'текст');
console.log(typeof true);
let notSet;
console.log(typeof notSet);
console.log('5' + 5);
console.log('5'-2);
console.log(5+5);
console.log(Number('12') +3);
console.log(Number('abc'));


//3 задание

const width =8;
const height = 5;
console.log('Площадь', width * height);
console.log('Перитр', 2 * (width + height));

const mark1= 5;
const mark2= 4;
const mark3= 5;
const average = (mark1 + mark2 + mark3)/3;
console.log('Ср бал', average.toFixed(2));

const totalMinutes = 135;
const hours = Math.floor(totalMinutes / 60);
const minutes = totalMinutes %60;
console.log(`${totalMinutes} минут = ${hours} ч ${minutes} мин`)

//4 задача

const city = '  чебокары  ';
console.log(city.length);
console.log(city.trim());
console.log(city.trim().toUpperCase());

const text = 'Практика по веб-разработке';
console.log(text.slice(0,8));
console.log(text.includes('Веб'));

const greeting = `Привет, ${fullName}! Добро пожаловть на сайт`;
console.log(greeting);


//console.log('Привет);   Uncaught SyntaxError: Invalid or unexpected token
console.log('Привет'); 

// console.log(fulName); tasks.js:73 Uncaught ReferenceError: fulName is not defined
console.log(fullName);

//let pagesCount Uncaught SyntaxError: Identifier 'pagesCount' has already be

//const width = 10 

//=======================================================

function greet(name) {
    return `Привет ${name}`;
}

console.log(greet('Анна'));
console.log(greet('Пётр'));


function isEven(number) {
    return number % 2 ===0;
}

console.log(isEven(10));
console.log(isEven(7));



function test() { 
    const inside = 'внутри'; 
    console.log(inside); 
} 

test(); 
//console.log(inside); 


const square = (x) => x*x;
const celsiusToFahrenheit = (c) => c *9/5+32;
const addnNumders = (a, b) => a+b;

console.log(square(7));
console.log(celsiusToFahrenheit(20));
console.log(addnNumders(2, 3));


const subject = ['Мат','Инф','Физ'];
console.log(subject.length);
console.log(subject[0]);
console.log(subject[subject.length -1]);

subject.push('история');
console.log(subject);
const removed = subject.pop();
console.log('Удалили', removed);


const numbers = [3, 8, 12, 5, 20, 1];
const doubled = numbers.map((x) => x*2);
const big = numbers.filter((x) => x >5);
console.log(doubled);
console.log(big);
console.log(numbers);


//==================================
//саомтсаятельная


function analyzeGrades(list) {
    let count = list.length;
    
    let sum = 0;
    for (let i = 0; i < list.length; i++) {
      sum = sum + list[i]; 
    }
    let average = sum / count;

    let roundedAverage = Math.round(average * 100) / 100;
    
    let countTwos = 0;
    for (let i = 0; i < list.length; i++) {
      if (list[i] === 2) {
        countTwos = countTwos + 1;
      }
    }
    
    console.log("Количество оценок: " + count);
    console.log("Средний балл: " + roundedAverage);
    console.log("Количество двоек: " + countTwos);
  }
  
  let myGrades = [5, 4, 3, 5, 2, 4, 5, 3];
  analyzeGrades(myGrades);
  
  
  
  

  for (let i = 1; i <= 10; i++){
    console.log(`9 x ${i} = ${9 * i}`);
}

const n = 5;
let sum = 0;
let k = 1;
while (k <+ n) {
    sum = sum + k;
    k = k+1;
}

console.log(`Сумма чисел от 1 до ${n}: ${sum}`);
