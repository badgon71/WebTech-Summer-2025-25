<?php

$food = $_POST["food"];

if ($food) {

    setcookie("favoriteFood", $food, time() + (30 * 24 * 60 * 60), "/");

}

Header("Location: ../View/food.php");

?>