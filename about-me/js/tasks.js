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





const score = 78;
let mark;

if (score >=90) {
    mark = 5;
} else if (score >= 75) {
    mark =4;
} else if (score >=60) {
    mark=3;
} else {
    mark=2;
}

console.log(`Баллов: ${score}, оценка ${mark}`)

const dayNumber = 3;
let dayName;

switch (dayNumber) {
    case 1:
        dayName = 'понеденльниу';
        break;
    case 2:
            dayName = 'Вт';
            break;
    case 3:
        dayName = 'Ср';
        break;
    case 4:
        dayName = 'Чт';
        break;
    case 5:
        dayName = 'ПТ';
        break;
    case 6:
        dayName = 'Сб';
        break;
    case 7:
        dayName = 'Вс';
        break;
    default:
        dayName = 'Такого дня нет'
}

console.log(`День ${dayNumber}: ${dayName}`);

const isWeekend = dayName === 6 || dayNumber === 7;
console.log('выходной', isWeekend)


for (let i = 1; i <= 10; i++){
    console.log(`7 x ${i} = ${7 * i}`);
}

const n = 5;
let sum = 0;
let k = 1;
while (k <+ n) {
    sum = sum + k;
    k = k+1;
}

console.log(`Сумма чисел от 1 до ${n}: ${sum}`);