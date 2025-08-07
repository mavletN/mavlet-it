const title = document.getElementById("mainTitle");
title.style.color = "blue";
console.log(title.innerText);

const inputField = document.querySelector(".form-field");
console.log(inputField.placeholder);

const greetButton = document.querySelector("#greetBtn");
console.log(greetButton.innerText);


const messages = document.querySelectorAll(".message");
messages.forEach((msg, index) => {
    msg.innerText = ` Новое сообщение №${index + 1}`;
});
console.log("guerySelectorAll NodeList:", messages);

const listItems = document.getElementsByClassName("list-item");
for(let i = 0; i < listItems.length; i++) {
    listItems[i].style.fontWeight = "bold";
    listItems[i].style.color = "red";
}

console.log("getElementsByClassName HTMLCollection:", listItems);


const allParagraphs = document.getElementsByTagName("p");
console.log("getElementsByTagName:");
for (let p of allParagraphs) {
    console.log(p.textContent);

}


greetButton.addEventListener("Click", () => {
    const name = inputField.value;
    if (name.trim() === "") {
        alert("Пожалуйстаб введите имя!");
    } else {
        alert(`Привет, ${name}!`);
        title.innerText = `Приветствуем, ${name}`;
        title.classList.add("highlight");

        
    }
})