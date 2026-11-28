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

loadPets();