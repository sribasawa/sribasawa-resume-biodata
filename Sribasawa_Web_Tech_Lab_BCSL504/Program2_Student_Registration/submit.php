<?php
function get_post($key) {
  return isset($_POST[$key]) ? trim($_POST[$key]) : "";
}

function clean($value) {
  return htmlspecialchars($value, ENT_QUOTES, "UTF-8");
}

$fullname = clean(get_post("fullname"));
$email    = clean(get_post("email"));
$phone    = clean(get_post("phone"));
$dob      = clean(get_post("dob"));
$gender   = clean(get_post("gender"));
$course   = clean(get_post("course"));
$semester = clean(get_post("semester"));
$address  = clean(get_post("address"));

$skills = [];
if (isset($_POST["skills"]) && is_array($_POST["skills"])) {
  foreach ($_POST["skills"] as $s) {
    $skills[] = clean(trim($s));
  }
}
$skills_text = count($skills) > 0 ? implode(", ", $skills) : "None selected";
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Registration Successful</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="site-header">
    <div class="container">
      <h1>Registration Successful</h1>
      <p class="tagline">Your application has been received</p>
    </div>
  </header>

  <main class="container">
    <section class="success-card">
      <h2>Submitted Details</h2>
      <table class="info-table">
        <tr><th>Full Name</th><td><?php echo $fullname; ?></td></tr>
        <tr><th>Email</th><td><?php echo $email; ?></td></tr>
        <tr><th>Phone</th><td><?php echo $phone; ?></td></tr>
        <tr><th>Date of Birth</th><td><?php echo $dob; ?></td></tr>
        <tr><th>Gender</th><td><?php echo $gender; ?></td></tr>
        <tr><th>Course</th><td><?php echo $course; ?></td></tr>
        <tr><th>Semester</th><td><?php echo $semester; ?></td></tr>
        <tr><th>Skills</th><td><?php echo $skills_text; ?></td></tr>
        <tr><th>Address</th><td><?php echo nl2br($address); ?></td></tr>
      </table>
      <p>Please check the details above. If anything is wrong, use the link below to register again with the correct information.</p>
      <a class="btn" href="index.html">Register Another</a>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p>Web Technology Lab (BCSL504), Brindavan College of Engineering, Bengaluru</p>
    </div>
  </footer>
</body>
</html>
