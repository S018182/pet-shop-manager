const petList = document.querySelector('#pet-list');
const addPetForm = document.querySelector('#add-pet-form');
const formMessage = document.querySelector('#form-message');
const formHeading = document.querySelector('#form-heading');
const nameInput = document.querySelector('#pet-name');
const speciesInput = document.querySelector('#pet-species');
const saveButton = document.querySelector('#save-pet-button');
const cancelButton = document.querySelector('#cancel-edit-button');

let editingPetId = null;

function showListMessage(message) {
    const item = document.createElement('li');
    item.className = 'list-group-item';
    item.textContent = message;
    petList.replaceChildren(item);
}

async function loadPets() {
    try {
        // Ask the server for the current list of pets.
        const response = await fetch('/api/pets');

        if (!response.ok) {
            throw new Error('Could not load pets.');
        }

        const pets = await response.json();
        petList.replaceChildren();

        if (pets.length === 0) {
            showListMessage('No pets have been added yet.');
            return;
        }

        // Give each pet its own Edit button.
        for (const pet of pets) {
            const item = document.createElement('li');
            item.className = 'list-group-item';
            item.textContent = `${pet.name} (${pet.species})`;

            const editButton = document.createElement('button');
            editButton.type = 'button';
            editButton.className = 'btn btn-sm btn-outline-primary ms-3';
            editButton.textContent = 'Edit';
            editButton.addEventListener('click', () => startEditing(pet));

            item.append(editButton);
            petList.append(item);
        }
    } catch (error) {
        showListMessage('Could not load pets. Try refreshing the page.');
        console.error(error);
    }
}

function startEditing(pet) {
    // Remember the pet's ID and fill the form with its saved details.
    editingPetId = pet.id;
    nameInput.value = pet.name;
    speciesInput.value = pet.species;
    formHeading.textContent = 'Edit pet';
    saveButton.textContent = 'Save Changes';
    cancelButton.hidden = false;
    formMessage.textContent = '';
    nameInput.focus();
}

function resetPetForm() {
    editingPetId = null;
    addPetForm.reset();
    formHeading.textContent = 'Add a pet';
    saveButton.textContent = 'Add Pet';
    cancelButton.hidden = true;
}

cancelButton.addEventListener('click', () => {
    resetPetForm();
    formMessage.textContent = '';
    nameInput.focus();
});

addPetForm.addEventListener('submit', async (event) => {
    // Keep the page open while JavaScript sends the form data.
    event.preventDefault();
    formMessage.textContent = '';

    // Use PUT for an existing pet and POST for a new one.
    const isEditing = editingPetId !== null;
    const url = isEditing ? `/api/pets/${editingPetId}` : '/api/pets';
    const method = isEditing ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: nameInput.value,
                species: speciesInput.value
            })
        });

        if (!response.ok) {
            const data = await response.json().catch(() => ({}));
            throw new Error(data.error || 'Could not save the pet.');
        }

        resetPetForm();
        formMessage.textContent = isEditing ? 'Pet updated.' : 'Pet added.';
        await loadPets();
    } catch (error) {
        formMessage.textContent = error.message;
    }
});

loadPets();