<?php
require_once __DIR__ . '/functions.php';
include __DIR__ . '/header.php';
?>
<h2>Каталог</h2>
<?php
$products = array(
    array('name' => 'Мышь', 'price' => 1200, 'quantity' => 2),
    array('name' => 'Клавиатура', 'price' => 2500, 'quantity' => 3),
    array('name' => 'Коврик', 'price' => 500, 'quantity' => 4),
    array('name' => 'Кресло', 'price' => 5500, 'quantity' => 1)
);

$totaSum = 0;
foreach ($products as $product) {
    echo '<h3>' . htmlspecialchars($product['name'], ENT_QUOTES, 'UTF-8') . '</h3>';
    echo '<p>Цена: ' . $product['price'] . ' руб.</p>';
    echo '<p>Количество: ' . $product['quantity'] . '</p>';
    echo '<p>Итого: ' . getTotal($product['price'], $product['quantity']) . ' руб.</p>';
    echo 'Цена со скидкой 10%: ' .getDiscountPrice(getTotal($product['price'], $product['quantity']));
    $totaSum += getTotal($product['price'], $product['quantity']);
}
echo "<br> <br>";
echo "Сумма всех товаров: ". $totaSum;
?>
<?php include __DIR__ . '/footer.php'; ?>