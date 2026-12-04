<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>PHP: условия и циклы</title>
</head>

<body>
    <h1>Практика PHP</h1>
    <?php
    echo "PHP работате"
    ?>
</body>

</html>

<br>
#==========================================================

<h2>Задача 1</h2>
<?php
$number = 54;
if ($number > 0) {
    echo "Положительное";
} elseif ($number < 0) {
    echo "Отрицательное";
} else {
    echo "Ноль";
}
?>
<br>
<?php
if ($number % 2 === 0) {
    echo "четное";
} else {
    echo "нечетное";
}
?>

<br>
#==========================================================

<h2>Задача 2</h2>
<?php
$score = -50;
if ($score >= 100) {
    echo "Ошибка: баллы от 0 до 100";
} elseif ($score >= 90) {
    echo "Оценка 5";
} elseif ($score >= 75) {
    echo "Оценка 4";
} elseif ($score >= 60) {
    echo "Оценка 3";
} elseif ($score <= 0) {
    echo "Ошибка: баллы от 0 до 100";
} else {
    echo "Оценка 2";
}
?>

<br>
#==========================================================

<h2>Задача 3</h2>
<?php
echo "Числа от  до 10: <br>";
for ($i = 1; $i <= 20; $i++) {
    echo $i . " ";
}

echo "<br><br>";
echo "Числа от 2 до 20 тоько четныйе: <br>";
for ($i = 2; $i <= 20; $i += 2) {
    echo $i . " ";
}

echo "<br><br>";
$sum = 0;
for ($i = 1; $i <= 10; $i++) {
    $sum = $sum + $i;
}
echo "Сумма: " . $sum;

echo "<br><br>";
echo "обратный остчет <br>";
$i = 5;
while ($i >= 1) {
    echo $i . "<br>";
    $i--;
}

echo "<br><br>";
echo "таблица умножения на 9 <br>";
$y = 0;
$res = 0;
for ($y = 1; $y <= 10; $y++) {
    $res = 9 * $y;
    echo "9 x " . $y . " =" . $res . "<br>";
}

?>

<br>
#==========================================================

<h2>Задача 4</h2>
<?php
$subject = array(
    "мат",
    "Инф",
    "Физика",
);

$subject[] = "итория";
echo "Первый предмет: " . $subject[0] . "<br>";
echo "Второй предмет: " . $subject[1] . "<br>";
echo "Третий предмет: " . $subject[2] . "<br>";
echo "Последний предмет: " . end($subject) . "<br>";
echo "Колво предметов: " . count($subject);
?>

<br>
#==========================================================

<h2>Задача 5</h2>
<?php
$subjects = array(
    "мат",
    "Инф",
    "Физика",
    "история"
);

$subjects[] = "Химия";

echo "<ol>";
foreach ($subjects as $subject) {
    echo "<li>" . $subject . "</li>";
}
echo "</ol>";
?>

<?php
$grades = array(5, 4, 3, 5, 4);
$sum = 0;
echo "<ul>";
foreach ($grades as $grade) {
    echo "<li>" . $grade . "</li>";
}
echo "</ul>";

foreach ($grades as $grade) {
    $sum = $sum + $grade;
}
echo "сумма оценок: ". $sum;
?>

<br>
#==========================================================

<h2>Самостоятельная</h2>

<?php
$studen = "Настя";
$grades = array(3, 3, 3, 4, 3);
$i = 0;
$sum = 0;


echo "студент ". $studen;
echo "<ul>";
foreach ($grades as $grade) {
    echo "<li>" . $grade . "</li>";
    $i++;
    $sum = $sum + $grade;
}
echo "</ul>";
echo "кол во оценок: ".$i;
echo "<br>";
echo "Сумма оценок: ".$sum;
echo "<br>";
$average = $sum / count($grades);
echo "Ср балл: " .number_format($average, 2, '.', '');
echo "<br>";

if (!in_array(2, $grades) && $average >= 3.5) {
    echo "зачет";
} else {
    echo "Незачет";
}
?>