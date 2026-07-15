let studentCount = 0;

function registerStudent() {
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const creditCompleted = document.getElementById("creditCompleted").value;
  const department = document.getElementById("department").value;

  let hasFirstNameError = true;
  let hasLastNameError = true;
  let hasStudentIdError = true;
  let hasEmailError = true;
  let hasCreditError = true;
  let hasDepartmentError = true;

  document.getElementById("successMessage").innerHTML = "";

  // for first name 
  if (!firstName) {
    document.getElementById("firstNameError").innerHTML =
      "First name is required";
  } else {
    document.getElementById("firstNameError").innerHTML = "";
    hasFirstNameError = false;
  }

  // for last name 
  if (!lastName) {
    document.getElementById("lastNameError").innerHTML =
      "Last name is required";
  } else {
    document.getElementById("lastNameError").innerHTML = "";
    hasLastNameError = false;
  }

  // for student id 
  if (!studentId) {
    document.getElementById("studentIdError").innerHTML =
      "Student ID is required";
  } else if (!studentId.includes("-")) {
    document.getElementById("studentIdError").innerHTML =
      "Student ID must contain -";
  } else {
    document.getElementById("studentIdError").innerHTML = "";
    hasStudentIdError = false;
  }

  // for email
  if (!email) {
    document.getElementById("emailError").innerHTML = "Email is required";
  } else if (!email.includes("@student.aiub.edu")) {
    document.getElementById("emailError").innerHTML =
      "Email must contain @student.aiub.edu";
  } else {
    document.getElementById("emailError").innerHTML = "";
    hasEmailError = false;
  }

  // For Credit
  if (creditCompleted === "") {
    document.getElementById("creditError").innerHTML =
      "Credit completed is required";
  } else if (Number(creditCompleted) < 0) {
    document.getElementById("creditError").innerHTML =
      "Credit cannot be less than 0";
  } else if (Number(creditCompleted) >= 148) {
    document.getElementById("creditError").innerHTML =
      "Credit must be less than 148";
  } else {
    document.getElementById("creditError").innerHTML = "";
    hasCreditError = false;
  }

  // For Department
  if (!department) {
    document.getElementById("departmentError").innerHTML =
      "Department is required";
  } else {
    document.getElementById("departmentError").innerHTML = "";
    hasDepartmentError = false;
  }

  // Check validation
  if (
    !hasFirstNameError &&
    !hasLastNameError &&
    !hasStudentIdError &&
    !hasEmailError &&
    !hasCreditError &&
    !hasDepartmentError
  ) {
    studentCount++;

    const emptyMessage = document.getElementById("emptyMessage");

    if (emptyMessage) {
      emptyMessage.remove();
    }

    const studentList = document.getElementById("studentList");

    const newRow = document.createElement("tr");

    newRow.innerHTML =
      "<td>" +
      studentCount +
      "</td>" +
      "<td>" +
      firstName +
      "</td>" +
      "<td>" +
      lastName +
      "</td>" +
      "<td>" +
      studentId +
      "</td>" +
      "<td>" +
      email +
      "</td>" +
      "<td>" +
      creditCompleted +
      "</td>" +
      "<td>" +
      department +
      "</td>";

    studentList.appendChild(newRow);

    document.getElementById("successMessage").innerHTML =
      "Student registered successfully!";
    document.getElementById("successMessage").style.color = "green";

    // Clear the input fields after successful registration
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("email").value = "";
    document.getElementById("creditCompleted").value = "";
    document.getElementById("department").value = "";
  }

  // Prevent page reload
  return false;
}