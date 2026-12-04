<?php
include __DIR__ . '/head.php';
?>
<?php
$products = array(
    array('name' => 'Мышь', 'price' => 1200, 'quantity' => 2, 'sail' => 10),
    array('name' => 'Клавиатура', 'price' => 2500, 'quantity' => 3, 'sail' => 15),
    array('name' => 'Коврик', 'price' => 500, 'quantity' => 4, 'sail' => 5),
    array('name' => 'Кресло', 'price' => 5500, 'quantity' => 1, 'sail' => 30)
);

$totaSum = 0;
foreach ($products as $product) {
     $discountFraction = $product['sail'] * 0.01; 
     $totalCost = $product['price'] * $product['quantity']; 
     $discountRub = $totalCost * $discountFraction; 
     $finalPrice = $totalCost - $discountRub; 

     echo '<h3>' . htmlspecialchars($product['name'], ENT_QUOTES, 'UTF-8') . '</h3>';
     echo '<p>Цена: ' . $product['price'] . ' руб.</p>';
     echo '<p>Количество: ' . $product['quantity'] . '</p>';
     echo '<p>Цена без скидки: ' . $totalCost . ' руб.</p>';
     echo '<p>Цена со скидкой товара (' . $product['sail'] . '%): ' . $finalPrice . ' руб.</p>';
     echo '<p>Скидка в Рублях: ' . $discountRub . ' руб.</p>';
     $totaSum += $finalPrice; 
}
echo "<br> <br>";
echo "Сумма всех товаров: ". $totaSum;
?>


<br>
#=============================================================
<h2>Тип Данных</h2>

<?php
$inStock = true;
$rating = 4.7;
var_dump($product['name']);
echo '<br>';

var_dump($product['price']);
echo '<br>';

var_dump($product['quantity']);
echo '<br>';

var_dump($inStock);
echo '<br>';

var_dump($rating);
echo '<br>';

?>

<br>
#=============================================================

<h2>О разработчике</h2>
<?php
$name = 'Егорова Анастасия';
$group = 'ИС-2к-25';
$cours = '2';
$city = 'Чебоксары';

echo "<ul>";
echo "<li> Имя: ".$name;
echo "<li> Группа: ".$group;
echo "<li> Курс: ".$cours;
echo "<li> Город: ".$city;
echo "</ul>";
?>

<?php include __DIR__ . '/footer.php'; ?>
