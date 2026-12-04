<?php
function getTotal($price, $quantity) {
    return $price * $quantity;
}
function getDiscountPrice($total) {
    return $total * 0.9;
}
function greet($name) {
    echo "Привет".$name. "!";
}
function rectabgleArea($width, $height) {
    return $width * $height;
}
?>