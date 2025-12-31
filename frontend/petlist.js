document.addEventListener('DOMContentLoaded', function() {
    const petGrid = document.getElementById('pet-grid');
    
    // Fetch pets from the server
    fetch('/api/pets')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(pets => {
        // Clear loading indicator
        petGrid.innerHTML = '';
        
        if (pets.length === 0) {
          // Show message if no pets are registered
          petGrid.innerHTML = `
            <div class="pr-no-pets">
              <i class="fas fa-paw fa-3x" style="color: #ccc; margin-bottom: 15px;"></i>
              <h3>No pets registered yet</h3>
              <p>Be the first to add your pet to our registry!</p>
              <a href="index.html" class="pr-return-btn">
                <i class="fas fa-plus-circle"></i> Register a Pet
              </a>
            </div>
          `;
          return;
        }
        
        // Render each pet as a card
        pets.forEach(pet => {
          const petCard = createPetCard(pet);
          petGrid.appendChild(petCard);
        });
      })
      .catch(error => {
        console.error('Error fetching pets:', error);
        petGrid.innerHTML = `
          <div class="pr-no-pets">
            <i class="fas fa-exclamation-triangle fa-3x" style="color: #e74c3c; margin-bottom: 15px;"></i>
            <h3>Error loading pets</h3>
            <p>There was a problem loading the pet registry. Please try again later.</p>
          </div>
        `;
      });
    
    // Function to create a pet card element
    function createPetCard(pet) {
      const card = document.createElement('div');
      card.className = 'pr-pet-card';
      
      // Default image if no photo is available
      const photoSrc = pet.photo || 'https://via.placeholder.com/300x200?text=No+Photo';
      
      // Format the pet description
      const description = pet.description || 'No description available';
      
      // Create the card HTML structure
      card.innerHTML = `
        <img src="${photoSrc}" alt="${pet.species} - ${pet.breed}" class="pr-pet-image">
        <div class="pr-pet-details">
          <h3 class="pr-pet-name">${pet.species.charAt(0).toUpperCase() + pet.species.slice(1)}</h3>
          <p class="pr-pet-breed">${pet.breed || 'Unknown breed'}</p>
          <p class="pr-pet-description">${description}</p>
          ${pet.location ? `
            <div class="pr-pet-location">
              <i class="fas fa-map-marker-alt"></i>
              <span>${pet.location}</span>
            </div>
          ` : ''}
        </div>
      `;
      
      return card;
    }
  });