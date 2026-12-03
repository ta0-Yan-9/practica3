console.log('jQuery подключена'); 
console.log('Версия:', $.fn.jquery); 

$('#change-btn').click(function () {
    $('#message').text('Текст изменен через JQ!')
    $('#message').css('color', 'green'); 
});

$('#hide-btn').click(function(){
    $('#info-box').hide();
})

$('#show-btn').click(function(){
    $('#info-box').show();
})
$('#info-box').toggle();


$('#hello-btn').click(function() {
    const name = $('#name-input').val().trim();
    
    if(name === '') {
        $('#hello-result').text('Введите имя');
    } else {
        $('#hello-result').text('привет, ' + name + '!');
    }
});


$('#load-btn').click(function () {

    $('#users').text('Загрузка...');

    $.ajax({
        url: './js/user.json',
        method: 'GET',

        success: function (users) {
            $('#users').empty();

            const count = document.createElement('p')
            count.textContent = `Кол во пользователей: ${users.length}`;
            $('#users')[0].prepend(count);

            for (const user of users) {
                const card = $('<div>').addClass('card');
                
                $('<h3>').text(user.name).appendTo(card);
                $('<p>').text(user.email).appendTo(card);
                $('<p>').text(user.phone).appendTo(card);
                $('<p>').text(user.city).appendTo(card);
                $('#users').append(card);

                card.css('background-color', 'pink'); 
                card.css('color', 'white'); 
            }
        },

        error: function () {
            $('#users').text('Ошбка загрузки');
        }
        
    });
});

$(document).ready(function() {

    $('#info-subject').text('Веб-разработка');
    $('#info-group').text('ИС-2к-25');
    $('#info-student').text('Вера и Настя');

    $('#toggle-info-btn').click(function() {
        $('#course-info').toggle();
    });

});