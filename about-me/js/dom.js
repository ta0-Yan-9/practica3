console.log('DOM пождключен');


const massage = document.querySelector('#massage');
massage.textContent = "тепреть я умею менять содержимое страницы";

const studentgroup = document.querySelector('#student-group');
studentgroup.textContent = "ИС-2к-25";

const mainTitle = document.querySelector('#main-title');
mainTitle.textContent = 'Практическая работа Егорова Анастасия, Чернова Вера';

console.log(mainTitle.textContent);

const studentName = 'Егорова  Чернова';
const studentGroup = 'Ис-2к-25';

document.querySelector('#student-name').textContent = `Студент: ${studentName}`;
document.querySelector('#student-group').textContent = `Группа: ${studentGroup}`;


const productCard = document.querySelector('#product-card');
productCard.style.backgroundColor = '#e8f4ff';
productCard.style.padding = '20px';
productCard.style.border = '2px solid blue';
productCard.style.borderRadius = '10px';

productCard.style.fontSize = '#24px';
productCard.style.padding = '20px';
productCard.style.width = '300px'; 
productCard.style.color = 'blue';


const productPrice = document.querySelector('#product-price');

productPrice.style.color = 'green';
productPrice.style.fontWeight = 'bold';
const items = document.querySelectorAll('#subjects li');
console.log('Количество предметов: ', items.length);
for (const item of items) {
    item.style.color = 'darkblue';
    item.style.fontSize = '20px';
}


items[0].textContent = 'Веб-разработка';
items[items.length - 1].style.fontWeight = 'bold';

const statusText = document.querySelector('#status');

statusText.classList.add('success');
statusText.textContent = 'статус: выполнено';