console.log("Работа с API подключена");

const student = {
  name: "Вера и Настя",
  group: "ИС-2К-25",
  age: 18,
  city: "Чебоксары",
  subjects: ["html", "CSS", "javaScript", "PHP"],
};

console.log(student);
console.log(student.name);
console.log(student.subjects);

const jsonText = JSON.stringify(student);
console.log("JSON:", jsonText);

const restoredStudent = JSON.parse(jsonText);
console.log("После преобразования:", restoredStudent);

const jsonResult = document.querySelector("#json-result");
jsonResult.textContent = `Студент: ${restoredStudent.name}, 
группа: ${restoredStudent.group},
Город: ${restoredStudent.city},
Кол во предметтов: ${restoredStudent.subjects.length}`;

//=======================================================

const loadPostBtn = document.querySelector("#load-post");

const postResult = document.querySelector("#post-result");

loadPostBtn.addEventListener("click", function () {
  postResult.textContent = "загрузка...";

  fetch("./js/post.json")
    .then((Response) => {
      if (!Response.ok) {
        throw new Error("Ошибка HTTP: " + Response.status);
      }

      return Response.json();
    })

    .then((data) => {
      postResult.textContent = `ЗАголовок записи: ${data.title}`;

      console.log(data);
    })

    .catch((error) => {
      postResult.textContent = "Ошибка закгрузки";

      console.error(error);
    });
});


//======================================================

const loadUsersBtn = document.querySelector('#load-users');
const usersResult = document.querySelector('#users-result');

loadUsersBtn.addEventListener('click', function () {
    
    usersResult.textContent = 'Загрузка пользователей...';

    fetch('./js/user.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка HTTP: ' + response.status);
            }
            return response.json();
        })
        .then(users => {
            usersResult.textContent = '';

            const count = document.createElement('p')
            count.textContent = `Кол во пользователей: ${users.length}`;
            usersResult.prepend(count);

            for (const user of users) {
                const card = document.createElement('div');
                card.className = 'card';

                const title = document.createElement('h3');
                title.textContent = user.name;

                title.style.color = '#d9534f';
                const email = document.createElement('p');
                email.textContent = `Email: ${user.email}`;

                const phone = document.createElement('p');
                phone.textContent = `Телефон: ${user.phone}`;

                const city = document.createElement('p');
                city.textContent = `Город: ${user.city}`;


                card.append(title, email, phone, city);
                usersResult.append(card);
                 
            }
        })
        .catch(error => {
            usersResult.textContent = 'Не удалось загрузить пользователей';
            usersResult.className = 'error';
            console.error(error);
        });
});

//====================================================

const loadProductsBtn = document.querySelector('#load-products');
const productsResult = document.querySelector('#products-result');

loadProductsBtn.addEventListener('click', function () {
    productsResult.textContent = 'Загрузка товаров...';

    fetch('./js/catalog.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка HTTP: ' + response.status);
            }
            return response.json();
        })
        .then(data => {
            productsResult.textContent = '';
            
            for (const product of data.products) {
                const card = document.createElement('div');
                card.className = 'card';

                const title = document.createElement('h3');
                title.textContent = product.title;

                const price = document.createElement('p');
                price.textContent = `Цена: ${product.price}`;

                const description = document.createElement('p');
                description.textContent = `Описание: ${product.description}`;

                const rating = document.createElement('p');
                rating.textContent = `Рейтинг: ${product.rating}`;

                const image = document.createElement('img'); 
                image.src = product.img; 
                image.alt = product.title; 
                image.width = 150;

                card.append(image, title, price, description ,rating);
                productsResult.append(card);

                 
            }
        })
        .catch(error => {
            productsResult.textContent = 
                'Не удалось загрузить каталог';
            console.error(error);
        });
});