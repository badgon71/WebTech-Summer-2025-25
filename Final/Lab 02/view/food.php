<?php

$favoriteFood = $_COOKIE["favoriteFood"] ?? "";

?>

<html>
<body>

<?php

if ($favoriteFood) {

    echo "Hi, We know about your favorite food " . $favoriteFood;

} else {

?>

<form action="../Controller/foodController.php" method="post">

    <fieldset>

        <legend>Favorite Food</legend>

        <table>

            <tr>
                <td>Please let us know about your favorite food</td>

                <td>
                    <input type="text" name="food"/>
                </td>
            </tr>

            <tr>
                <td></td>

                <td>
                    <input type="submit" value="Submit"/>
                </td>
            </tr>

        </table>

    </fieldset>

</form>

<?php

}

?>

</body>
</html>