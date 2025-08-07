let contact = [
    {
        id: 1,
        name: "Madina",
        number: "+996 555 55 55 55 ",
        email: "mavletnurjanov@gmail.com",
    },
    {
        id: 2,
        name: "Mavlet",
        number: "+996 111 11 11 11",
        email: "mavletnurjanov@gmail.com",
    }

    
]

const name = document.querySelector(".name");
const number = document.querySelector(".number");
const email = document.querySelector(".email");
const addBtn = document.querySelector(".add_contact");
const ul = document.querySelector(".contact_list");

function render() {
    ul.innerHTML = "";
    contact.forEach((el)  =>{
        const li =document.createElement("li");
        li.setAttribute("data-id", el.id);
    li.innerHTML = `<span>${el.name} -- ${el.number} -- ${el.email}</span> 
    <button class="delete_btn">Delete</button>`;
    ul.append(li);
   })
}

render();


const addContact = (newName, newNumber, newEmail) => {
    contact.push(
        {
            id: Date.now(),
            name: newName,
            number: newNumber,
            email: newEmail
        })
}

const deleteContact = (currentId) => {
    const newContacts = contact.filter((el) => {
        if (el.id === currentId) {

        } else {
            return el;
        }
    });
    contact = newContacts;
}



addBtn.addEventListener("click", () => {
    addContact(name.value, number.value, email.value)
    render()
})


ul.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete_btn")) {
        const li = event.target.parentElement
        const id = li.getAttribute("data-id")
        deleteContact(+id)
        render()
    }
})