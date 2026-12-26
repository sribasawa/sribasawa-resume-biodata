$(document).ready(function () {
  // 1. Navigation highlighting
  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  var pageKey = currentPage.replace(".html", "");
  $('.main-nav a[data-page="' + pageKey + '"]').addClass("active");

  // 2. Skills filter (resume.html only)
  $("#skill-filter").on("keyup", function () {
    var query = $(this).val().toLowerCase();
    $("#skill-list li").each(function () {
      var skill = $(this).text().toLowerCase();
      $(this).toggle(skill.indexOf(query) !== -1);
    });
  });

  // 3. Project accordion (resume.html only)
  $(".project-title").on("click", function () {
    $(this).next(".project-body").slideToggle(200);
    $(this).toggleClass("open");
  });

  // 4. Print button (resume.html only)
  $("#print-btn").on("click", function () {
    window.print();
  });
});
