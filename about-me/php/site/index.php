<?php
require_once __DIR__ . '/functions.php';
include __DIR__ . '/header.php';
?>
<h2>Главная страница</h2>
<p>Я изучаю функции и подключение PHP-файлов.</p>
<p><?php echo greet('Настя'); ?></p>
<p>Площадь 8 × 5: <?php echo rectabgleArea(8, 5); ?></p>
<?php include __DIR__ . '/footer.php'; ?>