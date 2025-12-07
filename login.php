<?php
// Simple login without database

// Define some example credentials
$valid_username = "admin";
$valid_password = "12345";

// Get data from form
$username = $_POST['username'];
$password = $_POST['password'];

// Check credentials
if ($username === $valid_username && $password === $valid_password) {
    // Redirect to success page
    header("Location: success.html");
    exit();
} else {
    echo "<h2 style='color:red;text-align:center;'>Invalid username or password!</h2>";
    echo "<p style='text-align:center;'><a href='login.html'>Try again</a></p>";
}
?>