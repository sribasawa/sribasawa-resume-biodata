$(document).ready(function () {
  function setError(fieldId, message) {
    $("#" + fieldId + "-error").text(message);
    $("#" + fieldId).addClass("invalid");
  }

  function clearError(fieldId) {
    $("#" + fieldId + "-error").text("");
    $("#" + fieldId).removeClass("invalid");
  }

  function validateField(fieldId) {
    var value = $.trim($("#" + fieldId).val());

    if (fieldId === "fullname") {
      if (value === "") { setError("fullname", "Full name is required."); return false; }
      clearError("fullname");
      return true;
    }

    if (fieldId === "email") {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value === "") { setError("email", "Email is required."); return false; }
      if (!emailPattern.test(value)) { setError("email", "Enter a valid email address."); return false; }
      clearError("email");
      return true;
    }

    if (fieldId === "phone") {
      var phonePattern = /^[0-9]{10}$/;
      if (value === "") { setError("phone", "Phone number is required."); return false; }
      if (!phonePattern.test(value)) { setError("phone", "Enter a 10 digit phone number."); return false; }
      clearError("phone");
      return true;
    }

    if (fieldId === "dob") {
      if (value === "") { setError("dob", "Date of birth is required."); return false; }
      clearError("dob");
      return true;
    }

    if (fieldId === "course") {
      if (value === "") { setError("course", "Select a course."); return false; }
      clearError("course");
      return true;
    }

    if (fieldId === "semester") {
      if (value === "") { setError("semester", "Select a semester."); return false; }
      clearError("semester");
      return true;
    }

    if (fieldId === "address") {
      if (value === "") { setError("address", "Address is required."); return false; }
      clearError("address");
      return true;
    }

    return true;
  }

  function validateGender() {
    if ($('input[name="gender"]:checked').length === 0) {
      $("#gender-error").text("Select a gender.");
      return false;
    }
    $("#gender-error").text("");
    return true;
  }

  ["fullname", "email", "phone", "dob", "course", "semester", "address"].forEach(function (fieldId) {
    $("#" + fieldId).on("blur change", function () {
      validateField(fieldId);
    });
  });

  $('input[name="gender"]').on("change", validateGender);

  $("#registration-form").on("submit", function (event) {
    var isValid = true;
    ["fullname", "email", "phone", "dob", "course", "semester", "address"].forEach(function (fieldId) {
      if (!validateField(fieldId)) {
        isValid = false;
      }
    });

    if (!validateGender()) {
      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
      $(".invalid").first().focus();
    }
  });
});
