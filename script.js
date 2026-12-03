/* Hämtar alla element vi behöver överst, innan de används */
const checkbox = document.querySelector('input[type="checkbox"]');
const textField = document.getElementsByClassName("textfield");
const subDiv = document.getElementById("box");
const button = document.getElementById("button");

function updateBoxText(event) {
  console.log(event.target);

  if (event.target.id === "content") {
    subDiv.textContent = event.target.value;
  }
}
