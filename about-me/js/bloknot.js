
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