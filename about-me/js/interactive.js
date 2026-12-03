const container = document.querySelector('#container');
const newParagraph = document.createElement('p');
const newParagraph2 = document.createElement('p');

newParagraph.textContent =
'Этот абзац создан с помощью Js';
container.append(newParagraph);

newParagraph2.textContent =
'параграф 2';
container.append(newParagraph2);

const heading = document.createElement('h3'); 
heading.textContent = 'Мои навыки'; 
container.append(heading); 

heading.style.color = 'blue';


//==================================================

const taskInput = document.querySelector('#task-input');
const addTaskBtn = document.querySelector('#add-task');
const taskList = document.querySelector('#task-list');

addTaskBtn.addEventListener('click', function() {
    const tasktext = taskInput.value.trim();

    if (tasktext === '') {
        alert('Введите название задиачи');
        return;
    }

    const li = document.createElement('li');
    li.textContent = tasktext + '';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', function() {
        li.remove();
    });

    li.append(deleteBtn);
    taskList.append(li);

    const doneBtn = document.createElement('button'); 
doneBtn.textContent = 'Выполнено'; 
doneBtn.addEventListener('click', function () { 
li.classList.toggle('completed'); 
 doneBtn.style.color = 'green'
 li.style.color = 'green'
}); 
li.append(doneBtn); 

    taskInput.value = '';
});

//=======================================

const questions = document.querySelectorAll('.question');

for (const question of questions) {
    question.addEventListener('click', function () {
        const answer = question.nextElementSibling;
        answer.classList.toggle('open')
        answer.style.backgroundColor = 'green';
    });
}

//==========================================
const images = [
    'photo/ава.webp',
    'photo/git.PNG',
    'photo/i.webp',
    'photo/css.PNG'
]

let currentSlide = 0;

const sliderImage = document.querySelector('#slider-image');
const slideNumber = document.querySelector('#slide-number');
const nextBtn = document.querySelector('#next-slide');
const prevBtn = document.querySelector('#prev-slide');

function showSlide() {
    sliderImage.src = images[currentSlide];
    
    slideNumber.textContent = 
        `Слайд ${currentSlide + 1} из ${images.length}`;
}

nextBtn.addEventListener('click', function () {
    currentSlide++;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }

    showSlide();
});

prevBtn.addEventListener('click', function () {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = images.length - 1;
    }

    showSlide();
});

showSlide();
