"use strict";

// Select webpage elements
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const searchInput = document.getElementById("search-input");
const contactList = document.getElementById("contact-list");
const contactCount = document.getElementById("contact-count");
const message = document.getElementById("message");

// Storage key
const STORAGE_KEY = "connectbook-contacts";

// Retrieve contacts from local storage
function getContacts() {

    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        const contacts = savedData ? JSON.parse(savedData) : [];

        return Array.isArray(contacts) ? contacts : [];

    } catch (error) {
        console.error("Unable to retrieve contacts:", error);
        return [];
    }
}

// Save contacts in local storage
function saveContacts(contacts) {

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(contacts)
        );

        return true;

    } catch (error) {
        console.error("Unable to save contacts:", error);
        return false;
    }
}

// Create a contact card
function createContactCard(contact) {

    const card = document.createElement("article");
    card.className = "contact-card";

    const information = document.createElement("div");
    information.className = "contact-info";

    const name = document.createElement("h3");
    name.textContent = contact.name;

    const phone = document.createElement("p");
    phone.textContent = "Phone: " + contact.phone;

    const email = document.createElement("p");
    email.textContent = "Email: " + contact.email;

    information.append(name, phone, email);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        deleteContact(contact.id);
    });

    card.append(information, deleteButton);

    return card;
}

// Display contacts and search results
function displayContacts(searchTerm = "") {

    const contacts = getContacts();

    const filteredContacts = contacts.filter(function (contact) {

        return contact.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

    });

    contactList.replaceChildren();

    contactCount.textContent =
        contacts.length +
        (contacts.length === 1 ? " Contact" : " Contacts");

    if (filteredContacts.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent = contacts.length === 0
            ? "No contacts available. Add your first contact!"
            : "No matching contacts found.";

        contactList.appendChild(emptyMessage);

        return;
    }

    filteredContacts.forEach(function (contact) {

        contactList.appendChild(createContactCard(contact));

    });
}

// Add a new contact
function addContact(name, phone, email) {

    const contacts = getContacts();

    const newContact = {
        id: Date.now().toString() + Math.random().toString(36).slice(2),
        name: name,
        phone: phone,
        email: email
    };

    contacts.push(newContact);

    if (!saveContacts(contacts)) {

        message.textContent =
            "Unable to save contact. Please try again.";

        return;
    }

    contactForm.reset();
    searchInput.value = "";

    message.textContent = "Contact added successfully!";

    displayContacts();
}

// Delete a selected contact
function deleteContact(contactId) {

    const contacts = getContacts();

    const updatedContacts = contacts.filter(function (contact) {

        return contact.id !== contactId;

    });

    if (!saveContacts(updatedContacts)) {

        message.textContent =
            "Unable to delete contact.";

        return;
    }

    message.textContent = "Contact deleted successfully!";

    displayContacts(searchInput.value.trim());
}

// Handle form submission
contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !phone || !email) {

        message.textContent =
            "Please fill in all contact details.";

        return;
    }

    if (!/^[0-9+\-\s()]{7,15}$/.test(phone)) {

        message.textContent =
            "Please enter a valid phone number.";

        return;
    }

    addContact(name, phone, email);

});

// Search contacts by name
searchInput.addEventListener("input", function () {

    displayContacts(searchInput.value.trim());

});

// Load saved contacts when the website opens
displayContacts();