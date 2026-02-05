const name = document.querySelector(".name");
const age = document.querySelector(".age");
const create = document.querySelector(".create");
const save = document.querySelector(".save");
const list = document.querySelector(".list");

getPersons();

create.addEventListener("click", addPerson);
save.addEventListener("click", saveEdit);

function addPerson() {
  if (name.value === "" || age.value === "") return;
  let person = {
    id: Date.now(),
    name: name.value,
    age: age.value,
  };
  let data = JSON.parse(localStorage.getItem("persons")) || [];
  data.push(person);

  localStorage.setItem("persons", JSON.stringify(data));
  name.value = "";
  age.value = "";
  getPersons();
}

function getPersons() {
  list.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("persons")) || [];

  data.forEach((person, index) => {
    let card = document.createElement("div");
    card.classList.add("card");
    let text = document.createElement("div");
    text.classList.add("text");
    let btns = document.createElement("div");
    btns.classList.add("btns");
    let nameTitle = document.createElement("h2");
    nameTitle.textContent = "name: " + person.name;
    let ageTitle = document.createElement("h2");
    ageTitle.textContent = "age: " + person.age;
    let edit = document.createElement("button");
    edit.textContent = "edit";
    let del = document.createElement("button");
    del.textContent = "delete";

    edit.addEventListener("click", () => getOnePerson(index));
    del.addEventListener("click", () => delPerson(person.id));

    text.append(nameTitle);
    text.append(ageTitle);
    btns.append(edit);
    btns.append(del);

    card.append(text);
    card.append(btns);
    list.append(card);
  });
}

function delPerson(id) {
  let data = JSON.parse(localStorage.getItem("persons")) || [];
  data = data.filter((el) => el.id !== id);

  localStorage.setItem("persons", JSON.stringify(data));
  getPersons();
}

function getOnePerson(index) {
  let data = JSON.parse(localStorage.getItem("persons")) || [];
  let onePerson = data[index];
  name.value = onePerson.name;
  age.value = onePerson.age;

  age.setAttribute("data-index", index);

  create.style.display = "none";
  save.style.display = "block";
}

function saveEdit() {
  let index = age.getAttribute("data-index");

  let data = JSON.parse(localStorage.getItem("persons")) || [];

  data[index].name = name.value;
  data[index].age = age.value;

  localStorage.setItem("persons", JSON.stringify(data));

  name.value = "";
  age.value = "";

  create.style.display = "block";
  save.style.display = "none";

  getPersons();
}
