const plusbtn = document.querySelector(".btn-plus");
const trashbtn = document.querySelector(".btn-delete");
const assignments = [];

loadAssignments();

function createAssignment() {

  const assignment = document.createElement('div');
  assignment.classList.add('assignment');

  const title = document.createElement('h2');
  title.textContent = "Name";
  assignment.appendChild(title);

  const rubricBox = document.createElement('p');
  rubricBox.textContent = "Rubric";
  rubricBox.classList.add('rubric');
  assignment.appendChild(rubricBox);

  const dateBox = document.createElement('p');
  dateBox.textContent = "Due: ";
  dateBox.classList.add('date');
  assignment.appendChild(dateBox);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("assignment-check");
  assignment.appendChild(checkbox);

  checkbox.addEventListener("change", () => {
  assignment.classList.toggle("completed", checkbox.checked);
  });

  document.body.appendChild(assignment);
  makeEditable(title)
  makeEditable(rubricBox)
  makeEditable(dateBox)

  assignments.push(assignment);
}

function makeEditable(element) {
  element.addEventListener("click", () => {
    const currentText = element.textContent;
    const input = document.createElement("input");

    input.type = "text";
    input.value = currentText;
    input.style.width = "90%";

    element.replaceWith(input);
    input.focus();

    function save() {
      const newText = input.value;
      element.textContent = newText;
      input.replaceWith(element);
    }

    input.addEventListener("blur", save);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") { 
        input.blur(); 
      }
    });
  });
}



plusbtn.addEventListener('click', function(event) {
    createAssignment();
    saveAssignments();
});

trashbtn.addEventListener("click", () => {
  for (let i = assignments.length - 1; i >= 0; i--) {
    const assignment = assignments[i];
    const checkbox = assignment.querySelector(".assignment-check");
    if (checkbox.checked) {
      assignment.remove();
      assignments.splice(i, 1); 
    }
  }
  saveAssignments();
});

function loadAssignments() {
  const data = JSON.parse(localStorage.getItem("assignments")) || [];

  data.forEach(item => {
    const assignment = document.createElement("div");
    assignment.classList.add("assignment");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("assignment-check");
    checkbox.checked = item.completed;
    assignment.appendChild(checkbox);

    checkbox.addEventListener("change", () => {
      assignment.classList.toggle("completed", checkbox.checked);
      saveAssignments();
    });

    const title = document.createElement("h2");
    title.textContent = item.title;
    assignment.appendChild(title);

    const rubric = document.createElement("p");
    rubric.textContent = item.rubric;
    rubric.classList.add("rubric");
    assignment.appendChild(rubric);

    const date = document.createElement("p");
    date.textContent = item.date;
    date.classList.add("date");
    assignment.appendChild(date);

    document.body.appendChild(assignment);

    makeEditable(title);
    makeEditable(rubric);
    makeEditable(date);

    assignments.push(assignment);
  });
}

function saveAssignments() {
  const data = assignments.map(assignment => {
    return {
      title: assignment.querySelector("h2").textContent,
      rubric: assignment.querySelector(".rubric").textContent,
      date: assignment.querySelector(".date").textContent,
      completed: assignment.querySelector(".assignment-check").checked
    };
  });

  localStorage.setItem("assignments", JSON.stringify(data));
}


