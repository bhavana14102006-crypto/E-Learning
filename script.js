function addCourse() {
  const name = document.getElementById('courseName').value;

  if (!name) {
    alert("Enter course name");
    return;
  }

  const list = document.getElementById('courseList');
  const li = document.createElement('li');

  li.innerHTML = name + " - In Progress";
  list.appendChild(li);

  document.getElementById('courseName').value = "";
}
