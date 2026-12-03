/* Hämtar alla element vi behöver överst, innan de används */
const checkbox = document.querySelector('input[type="checkbox"]');
const textField = document.getElementsByClassName("textfield");
const subDiv = document.getElementById("box");
const button = document.getElementById("button");

/* Vi valde att lägga till css för att texten inte skulle vara på samma rad som remove knappen, och för att det skulle vara en box runt texten istället för en lång line över hela sidan */
subDiv.style.display = "table";
subDiv.style.padding = "10px";
subDiv.style.margin = "0 auto";

checkbox.addEventListener("change", updateBoxStyle);
textField[0].addEventListener("input", updateBoxStyle);
textField[0].addEventListener("input", updateBoxText);
textField[1].addEventListener("input", updateBoxText);

/* Tar bort diven ur DOM-trädet vid klick och loggar om den är ansluten eller inte */
button.addEventListener("click", function () {
  subDiv.remove();
  console.log("remove() kördes. Vad säger isConnected?", subDiv.isConnected);
});

/* Vi valde att lägga tillbaka diven efter den har tagits bort så att man kan använda den igen utan att behöva starta om sidan */
function ensureSubDiv() {
  if (!subDiv.isConnected) {
    button.insertAdjacentElement("afterend", subDiv);
  }
}

function updateBoxStyle() {
  ensureSubDiv();
  subDiv.style.backgroundColor = checkbox.checked ? textField[0].value : "";
}

function updateBoxText(event) {
  console.log(event.target);

  if (event.target.id === "content") {
    ensureSubDiv();
    subDiv.textContent = event.target.value;
  }
}
