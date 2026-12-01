
const number = 100;

if (number %2 === 0) {
    console.log(number + 'Четное');
} else {
    console.log(number + 'несчетное');
}

if (number > 0){
    console.log('Положительное');
} else if (number <0){
    console.log('Отриц');
}else{
    console.log('Ноль');
}




const userNumber = Number(prompt('ВВедите целое число'));
if (Number.isNaN(userNumber)) {
    console.log('Это не число')
} else if (userNumber % 2===0) {
    console.log(userNumber + '- четное')
} else {
    console.log(userNumber + '- НЕчетное')
}





console.log(rectangleArea(8, 5));
console.log(rectangleArea(3,4));


function isEven(number) {
    return number % 2 ===0;
}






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

