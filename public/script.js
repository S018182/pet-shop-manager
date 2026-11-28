const petList = document.querySelector('#pet-list');

async function loadPets() {
    try {
        // Ask Express for the current pet records.
        const response = await fetch('/api/pets');
        if (!response.ok) {
            throw new Error('Could not load pets.');
        }

        const pets = await response.json();
        petList.replaceChildren();

        // Create one list item for each record returned by the server.
        for (const pet of pets) {
            const item = document.createElement('li');
            item.className = 'list-group-item';
            item.textContent = `${pet.name} (${pet.species})`;
            petList.append(item);
        }

        if (pets.length === 0) {
            petList.textContent = 'No pets have been added yet.';
        }
    } catch (error) {
        petList.textContent = 'Could not load pets. Try refreshing the page.';
        console.error(error);
    }
}

const addPetForm = document.querySelector('#add-pet-form');
const formMessage = document.querySelector('#form-message');

addPetForm.addEventListener('submit', async (event) => {
    // Keep the page open while JavaScript sends the form data.
    event.preventDefault();
    formMessage.textContent = '';

    const name = document.querySelector('#pet-name').value;
    const species = document.querySelector('#pet-species').value;

    try {
        const response = await fetch('/api/pets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, species })
        });

        if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Could not add the pet.');
        }

        addPetForm.reset();
        formMessage.textContent = 'Pet added.';
        await loadPets();
    } catch (error) {
        formMessage.textContent = error.message;
    }
});

loadPets();