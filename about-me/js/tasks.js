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

//const width = 10 Uncaught SyntaxError: Identifier 'width' has already been de
