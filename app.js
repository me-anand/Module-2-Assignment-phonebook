let contacts = [];

async function fetchContacts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("Failed to fetch data");

        contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        alert(error.message);
    }
}

function displayContacts(data) {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    data.forEach(contact => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${contact.name} - ${contact.phone}</span>
            <div>
                <button onclick="editContact(${contact.id})">Edit</button>
                <button onclick="deleteContact(${contact.id})">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

fetchContacts();

/* Add / Update Contact */

function addOrUpdateContact() {
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const id = document.getElementById("contactId").value;

    if (!name || !phone) {
        alert("Please fill all fields");
        return;
    }

    if (id) {
        const index = contacts.findIndex(c => c.id == id);
        contacts[index].name = name;
        contacts[index].phone = phone;
    } else {
        const newContact = {
            id: Date.now(),
            name,
            phone
        };
        contacts.push(newContact);
    }

    displayContacts(contacts);
    clearForm();
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("contactId").value = "";
}


/*Edit Contact */
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    document.getElementById("name").value = contact.name;
    document.getElementById("phone").value = contact.phone;
    document.getElementById("contactId").value = contact.id;
}


/* Delete Contact*/

function deleteContact(id) {
    contacts = contacts.filter(contact => contact.id !== id);
    displayContacts(contacts);
}


/*Search Contact*/

function searchContact() {
    const searchValue = document.getElementById("search").value.toLowerCase();

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchValue) ||
        contact.phone.includes(searchValue)
    );

    displayContacts(filteredContacts);
}

