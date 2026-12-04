<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Основы PHP</title>
</head>
<body>

    <h1>Моя превая программа PHP</h1>
    <h2>Привет</h2>


    <?php

    $name = 'Настя';
    $group = 'ИС-2к-25';
    $age = 17;

    echo 'Имя:'. $name. '<br>';
    echo 'Группа:'. $group. '<br>';
    echo 'Возраст:'. $age. '<br>';
    ?>

    <h2>Задача 3 Арифметика</h2>

    <?php

    $a = 30;
    $b = 7;

    echo 'Сложение:'. ($a + $b) .'<br>';
    echo 'Вычитание:'. ($a - $b) .'<br>';
    echo 'Умножение:'. ($a * $b). '<br>';
    echo 'Деление:'. ($a / $b). '<br>';
    echo 'Остаток:'. ($a % $b). '<br>';


    $width = 8; 
    $height = 5; 
    $area = $width * $height; 
    echo "Площадь: " . $area; 

    ?>


    <h2>Типы данных</h2>

    <?php
        $name = 'Настя';
        $age = 18;
        $avarage = 4.5;
        $isStudent = true;

        var_dump($name);
        echo '<br>';

        var_dump($age);
        echo '<br>';

        var_dump($avarage);
        echo '<br>';

        var_dump($isStudent);
        echo '<br>';
    ?>
<br>

<?php
        $price = 1500;
        $product =  "Ноутбук";
        $available =  false;

        var_dump($price);
        echo '<br>';

        var_dump($product);
        echo '<br>';

        var_dump($available);
        echo '<br>';
    ?>


<br>


    <h2>Информация о товаре</h2>
    <?php
        $price = 2500;
        $product =  "Клавиатура";
        $quantity = 3;

        echo 'Название торвара:'. $product. '<br>';
        echo 'Цена:'. $price. '<br>';
        echo 'Кол во товара:'. $quantity. '<br>';
        echo 'Цена за весь товар:'. ($quantity * $price). '<br>';
        echo 'Цена со скидкой 10%:'. ($price * 0.9). '<br>';
    ?>
    
</body>
</html>