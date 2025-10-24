function initializeData() {
    
    const defaultSpecies = [
        { name: 'Leão', code: 'LEO001' },
        { name: 'Tigre', code: 'TIG001' },
        { name: 'Elefante', code: 'ELE001' },
        { name: 'Girafa', code: 'GIR001' },
        { name: 'Macaco', code: 'MAC001' },
        { name: 'Urso', code: 'URS001' }
    ];
    localStorage.setItem('zooSpecies', JSON.stringify(defaultSpecies));

    const defaultAnimals = [

        {
            id: '1',
            name: 'Simba',
            code: 'A001',
            species: 'Leão',
            age: 5,
            gender: 'Macho',
            health: 'Saudável',
            status: 'Presente',
            feedingTime: '09:00'
        },
        {
            id: '2',
            name: 'Nala',
            code: 'A002',
            species: 'Leão',
            age: 4,
            gender: 'Fêmea',
            health: 'Saudável',
            status: 'Presente',
            feedingTime: '09:00'
        },
        
        {
            id: '3',
            name: 'Rajah',
            code: 'A003',
            species: 'Tigre',
            age: 6,
            gender: 'Macho',
            health: 'Saudável',
            status: 'Presente',
            feedingTime: '10:00'
        },
        {
            id: '4',
            name: 'Shira',
            code: 'A004',
            species: 'Tigre',
            age: 5,
            gender: 'Fêmea',
            health: 'Saudável',
            status: 'Presente',
            feedingTime: '10:00'
        },

        {
            id: '5',
            name: 'Dumbo',
            code: 'A005',
            species: 'Elefante',
            age: 12,
            gender: 'Macho',
            health: 'Saudável',
            status: 'Presente',
            feedingTime: '08:00'
        },
        {
            id: '6',
            name: 'Tantor',
            code: 'A006',
            species: 'Elefante',
            age: 10,
            gender: 'Macho',
            health: 'Em Observação',
            status: 'Presente',
            feedingTime: '08:00'
        },

        {
            id: '7',
            name: 'Melman',
            code: 'A007',
            species: 'Girafa',
            age: 7,
            gender: 'Macho',
            health: 'Em Observação',
            status: 'Presente',
            feedingTime: '11:00'
        },
        {
            id: '8',
            name: 'Bridget',
            code: 'A008',
            species: 'Girafa',
            age: 6,
            gender: 'Fêmea',
            health: 'Em Observação',
            status: 'Presente',
            feedingTime: '11:00'
        },

        {
            id: '9',
            name: 'George',
            code: 'A009',
            species: 'Macaco',
            age: 4,
            gender: 'Macho',
            health: 'Em Recuperação',
            status: 'Ausente',
            feedingTime: '09:30'
        },
        {
            id: '10',
            name: 'Abu',
            code: 'A010',
            species: 'Macaco',
            age: 3,
            gender: 'Macho',
            health: 'Em Recuperação',
            status: 'Ausente',
            feedingTime: '09:30'
        },

        {
            id: '11',
            name: 'Baloo',
            code: 'A011',
            species: 'Urso',
            age: 8,
            gender: 'Macho',
            health: 'Doente',
            status: 'Ausente',
            feedingTime: '10:30'
        },
        {
            id: '12',
            name: 'Koda',
            code: 'A012',
            species: 'Urso',
            age: 5,
            gender: 'Macho',
            health: 'Doente',
            status: 'Ausente', 
            feedingTime: '10:30'
        }
    ];
    localStorage.setItem('zooAnimals', JSON.stringify(defaultAnimals));
    
    if (!localStorage.getItem('zooMovements')) {
        localStorage.setItem('zooMovements', JSON.stringify([]));
    }

    if (!localStorage.getItem('zooActivities')) {
        const defaultActivities = [
            {
                date: new Date().toISOString(),
                message: 'Sistema iniciado com sucesso'
            }
        ];
        localStorage.setItem('zooActivities', JSON.stringify(defaultActivities));
    }
}

function getSpecies() {
    return JSON.parse(localStorage.getItem('zooSpecies') || '[]');
}

function getAnimals() {
    return JSON.parse(localStorage.getItem('zooAnimals') || '[]');
}

function getMovements() {
    return JSON.parse(localStorage.getItem('zooMovements') || '[]');
}

function getActivities() {
    return JSON.parse(localStorage.getItem('zooActivities') || '[]');
}

function saveSpecies(species) {
    localStorage.setItem('zooSpecies', JSON.stringify(species));
}

function saveAnimals(animals) {
    localStorage.setItem('zooAnimals', JSON.stringify(animals));
}

function saveMovements(movements) {
    localStorage.setItem('zooMovements', JSON.stringify(movements));
}

function saveActivities(activities) {
    localStorage.setItem('zooActivities', JSON.stringify(activities));
}

function addActivity(message) {
    const activities = getActivities();
    activities.unshift({
        date: new Date().toISOString(),
        message: message
    });
    if (activities.length > 20) {
        activities.pop();
    }
    saveActivities(activities);
}

initializeData();

function updateDashboard() {
    const animals = getAnimals();
    const species = getSpecies();

    document.getElementById('totalAnimals').textContent = animals.length;
    document.getElementById('totalSpecies').textContent = species.length;
    document.getElementById('healthyAnimals').textContent = animals.filter(a => a.health === 'Saudável').length;
    document.getElementById('animalsPresent').textContent = animals.filter(a => a.status === 'Presente').length;

    updateSpeciesList();

    updateFeedingSchedule();
    
    updateHealthDistribution();
    
    updateRecentActivities();
}

function updateSpeciesList() {
    const animals = getAnimals();
    const species = getSpecies();
    const speciesList = document.getElementById('speciesList');
    
    if (!speciesList) return;
    
    speciesList.innerHTML = '';
    
    species.forEach(sp => {
        const count = animals.filter(a => a.species === sp.name).length;
        const item = document.createElement('div');
        item.className = 'species-item';
        item.innerHTML = `
            <div>
                <strong>${sp.name}</strong>
                <div class="species-code">${sp.code}</div>
            </div>
            <span class="species-count">${count}</span>
        `;
        speciesList.appendChild(item);
    });
}

function updateFeedingSchedule() {
    const animals = getAnimals();
    const feedingSchedule = document.getElementById('feedingSchedule');
    
    if (!feedingSchedule) return;
    
    feedingSchedule.innerHTML = '';
    
    const sortedAnimals = animals
        .filter(a => a.status === 'Presente')
        .sort((a, b) => a.feedingTime.localeCompare(b.feedingTime))
        .slice(0, 5);
    
    if (sortedAnimals.length === 0) {
        feedingSchedule.innerHTML = '<div class="empty-state"><i class="fas fa-utensils"></i><p>Nenhuma alimentação programada</p></div>';
        return;
    }
    
    sortedAnimals.forEach(animal => {
        const item = document.createElement('div');
        item.className = 'feeding-item';
        item.innerHTML = `
            <div>
                <strong>${animal.name}</strong> - ${animal.species}
            </div>
            <span class="feeding-time">${animal.feedingTime}</span>
        `;
        feedingSchedule.appendChild(item);
    });
}

function updateHealthDistribution() {
    const animals = getAnimals();
    const total = animals.length;
    
    if (total === 0) {
        document.getElementById('healthyBar').style.width = '0%';
        document.getElementById('observationBar').style.width = '0%';
        document.getElementById('recoveryBar').style.width = '0%';
        document.getElementById('sickBar').style.width = '0%';
        return;
    }
    
    const healthy = animals.filter(a => a.health === 'Saudável').length;
    const observation = animals.filter(a => a.health === 'Em Observação').length;
    const recovery = animals.filter(a => a.health === 'Em Recuperação').length;
    const sick = animals.filter(a => a.health === 'Doente').length;
    
    const healthyPercent = (healthy / total * 100).toFixed(1);
    const observationPercent = (observation / total * 100).toFixed(1);
    const recoveryPercent = (recovery / total * 100).toFixed(1);
    const sickPercent = (sick / total * 100).toFixed(1);
    
    document.getElementById('healthyBar').style.width = healthyPercent + '%';
    document.getElementById('observationBar').style.width = observationPercent + '%';
    document.getElementById('recoveryBar').style.width = recoveryPercent + '%';
    document.getElementById('sickBar').style.width = sickPercent + '%';
    
    document.getElementById('healthyLabel').textContent = healthy;
    document.getElementById('observationLabel').textContent = observation;
    document.getElementById('recoveryLabel').textContent = recovery;
    document.getElementById('sickLabel').textContent = sick;
}

function updateRecentActivities() {
    const activities = getActivities();
    const recentActivities = document.getElementById('recentActivities');
    
    if (!recentActivities) return;
    
    recentActivities.innerHTML = '';
    
    if (activities.length === 0) {
        recentActivities.innerHTML = '<div class="empty-state"><i class="fas fa-clipboard"></i><p>Nenhuma atividade recente</p></div>';
        return;
    }
    
    activities.slice(0, 10).forEach(activity => {
        const date = new Date(activity.date);
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-time">${date.toLocaleString('pt-BR')}</div>
            <div>${activity.message}</div>
        `;
        recentActivities.appendChild(item);
    });
}

function loadAnimalsGrid() {
    filterAnimals();
}

function loadSpeciesFilters() {
    const species = getSpecies();
    const filterSelect = document.getElementById('filterSpecies');
    const animalSpeciesSelect = document.getElementById('animalSpecies');
    
    if (filterSelect) {
        filterSelect.innerHTML = '<option value="">Todas as Espécies</option>';
        species.forEach(sp => {
            const option = document.createElement('option');
            option.value = sp.name;
            option.textContent = sp.name;
            filterSelect.appendChild(option);
        });
    }
    
    if (animalSpeciesSelect) {
        animalSpeciesSelect.innerHTML = '<option value="">Selecione uma espécie</option>';
        species.forEach(sp => {
            const option = document.createElement('option');
            option.value = sp.name;
            option.textContent = `${sp.name} (${sp.code})`;
            animalSpeciesSelect.appendChild(option);
        });
    }
}

function filterAnimals() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const filterSpecies = document.getElementById('filterSpecies')?.value || '';
    const filterHealth = document.getElementById('filterHealth')?.value || '';
    
    const animals = getAnimals();
    
    const filtered = animals.filter(animal => {
        const matchSearch = animal.name.toLowerCase().includes(searchTerm) ||
                          animal.code.toLowerCase().includes(searchTerm) ||
                          animal.species.toLowerCase().includes(searchTerm);
        const matchSpecies = !filterSpecies || animal.species === filterSpecies;
        const matchHealth = !filterHealth || animal.health === filterHealth;
        
        return matchSearch && matchSpecies && matchHealth;
    });
    
    displayAnimalsGrid(filtered);
}

function displayAnimalsGrid(animals) {
    const grid = document.getElementById('animalsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (animals.length === 0) {
        grid.innerHTML = '<div class="empty-state"><i class="fas fa-search"></i><p>Nenhum animal encontrado</p></div>';
        return;
    }
    
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        
        const healthClass = animal.health.toLowerCase()
            .replace('saudável', 'healthy')
            .replace('em observação', 'observation')
            .replace('em recuperação', 'recovery')
            .replace('doente', 'sick');
        
        const statusClass = animal.status === 'Presente' ? 'present' : 'absent';
        
        card.innerHTML = `
            <div class="animal-header">
                <h3 class="animal-name">${animal.name}</h3>
                <span class="animal-code">${animal.code}</span>
            </div>
            <div class="animal-details">
                <div class="detail-row">
                    <span class="detail-label">Espécie:</span>
                    <span class="detail-value">${animal.species}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Idade:</span>
                    <span class="detail-value">${animal.age} anos</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Sexo:</span>
                    <span class="detail-value">${animal.gender}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Saúde:</span>
                    <span class="health-badge ${healthClass}">${animal.health}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status:</span>
                    <span class="status-badge ${statusClass}">${animal.status}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Alimentação:</span>
                    <span class="detail-value">${animal.feedingTime}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

function openAddAnimalModal() {
    document.getElementById('addAnimalModal').classList.add('active');
    loadSpeciesFilters();
}

function closeAddAnimalModal() {
    document.getElementById('addAnimalModal').classList.remove('active');
    document.getElementById('addAnimalForm').reset();
}

function openAddSpeciesModal() {
    document.getElementById('addSpeciesModal').classList.add('active');
}

function closeAddSpeciesModal() {
    document.getElementById('addSpeciesModal').classList.remove('active');
    document.getElementById('addSpeciesForm').reset();
}

function handleAddAnimal(e) {
    e.preventDefault();
    
    const animals = getAnimals();
    
    const newAnimal = {
        id: Date.now().toString(),
        name: document.getElementById('animalName').value,
        code: document.getElementById('animalCode').value,
        species: document.getElementById('animalSpecies').value,
        age: parseInt(document.getElementById('animalAge').value),
        gender: document.getElementById('animalGender').value,
        health: document.getElementById('animalHealth').value,
        status: 'Presente',
        feedingTime: document.getElementById('animalFeeding').value
    };
    
    animals.push(newAnimal);
    saveAnimals(animals);
    addActivity(`Novo animal cadastrado: ${newAnimal.name} (${newAnimal.species})`);
    
    closeAddAnimalModal();
    loadAnimalsGrid();
    
    alert('Animal cadastrado com sucesso!');
}

function handleAddSpecies(e) {
    e.preventDefault();
    
    const species = getSpecies();
    
    const newSpecies = {
        name: document.getElementById('speciesName').value,
        code: document.getElementById('speciesCode').value
    };
    
    if (species.find(s => s.name === newSpecies.name || s.code === newSpecies.code)) {
        alert('Esta espécie ou código já está registrado!');
        return;
    }
    
    species.push(newSpecies);
    saveSpecies(species);
    addActivity(`Nova espécie registrada: ${newSpecies.name} (${newSpecies.code})`);
    
    closeAddSpeciesModal();
    loadSpeciesFilters();
    
    alert('Espécie registrada com sucesso!');
}

function loadAnimalsStatus() {
    const animals = getAnimals();
    
    const present = animals.filter(a => a.status === 'Presente');
    const absent = animals.filter(a => a.status === 'Ausente');
    
    displayStatusList('presentAnimalsList', present, 'present');
    displayStatusList('absentAnimalsList', absent, 'absent');
}

function displayStatusList(elementId, animals, statusClass) {
    const list = document.getElementById(elementId);
    if (!list) return;
    
    list.innerHTML = '';
    
    if (animals.length === 0) {
        list.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>Nenhum animal nesta categoria</p></div>';
        return;
    }
    
    animals.forEach(animal => {
        const item = document.createElement('div');
        item.className = 'status-item';
        item.innerHTML = `
            <div class="status-item-info">
                <strong>${animal.name}</strong>
                <span>${animal.species} - ${animal.code}</span>
            </div>
            <span class="status-badge ${statusClass}">${animal.status}</span>
        `;
        list.appendChild(item);
    });
}

function loadMovementsHistory() {
    const movements = getMovements();
    const tbody = document.getElementById('movementsTableBody');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (movements.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem; color: #6c757d;">Nenhum movimento registrado</td></tr>';
        return;
    }
    
    movements.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    movements.forEach(movement => {
        const date = new Date(movement.date);
        const row = document.createElement('tr');
        
        const typeClass = movement.type === 'Entrada' ? 'entrada' : 'saida';
        
        row.innerHTML = `
            <td>${date.toLocaleString('pt-BR')}</td>
            <td>${movement.animalName}</td>
            <td>${movement.animalCode}</td>
            <td><span class="movement-type ${typeClass}">${movement.type}</span></td>
            <td>${movement.reason}</td>
        `;
        
        tbody.appendChild(row);
    });
}

function loadMovementAnimals() {
    const animals = getAnimals();
    const select = document.getElementById('movementAnimal');
    
    if (!select) return;
    
    select.innerHTML = '<option value="">Selecione um animal</option>';
    
    animals.forEach(animal => {
        const option = document.createElement('option');
        option.value = animal.id;
        option.textContent = `${animal.name} - ${animal.species} (${animal.code})`;
        option.dataset.name = animal.name;
        option.dataset.code = animal.code;
        option.dataset.status = animal.status;
        select.appendChild(option);
    });
}

function openMovementModal() {
    document.getElementById('movementModal').classList.add('active');
}

function closeMovementModal() {
    document.getElementById('movementModal').classList.remove('active');
    document.getElementById('movementForm').reset();
}

function handleMovementRegistration(e) {
    e.preventDefault();
    
    const animals = getAnimals();
    const movements = getMovements();
    
    const animalSelect = document.getElementById('movementAnimal');
    const selectedOption = animalSelect.options[animalSelect.selectedIndex];
    const animalId = animalSelect.value;
    const movementType = document.querySelector('input[name="movementType"]:checked').value;
    const reason = document.getElementById('movementReason').value;
    
    const animal = animals.find(a => a.id === animalId);
    if (!animal) {
        alert('Animal não encontrado!');
        return;
    }
    
    if (movementType === 'Entrada' && animal.status === 'Presente') {
        alert('Este animal já está presente no zoológico!');
        return;
    }
    
    if (movementType === 'Saída' && animal.status === 'Ausente') {
        alert('Este animal já está ausente do zoológico!');
        return;
    }
    
    animal.status = movementType === 'Entrada' ? 'Presente' : 'Ausente';
    saveAnimals(animals);
    
    const movement = {
        date: new Date().toISOString(),
        animalName: animal.name,
        animalCode: animal.code,
        type: movementType,
        reason: reason
    };
    
    movements.push(movement);
    saveMovements(movements);
    addActivity(`${movementType} registrada: ${animal.name} - ${reason}`);
    
    closeMovementModal();
    loadAnimalsStatus();
    loadMovementsHistory();
    
    alert('Movimento registrado com sucesso!');
}

function loadHealthSections() {
    const animals = getAnimals();
    
    const healthy = animals.filter(a => a.health === 'Saudável');
    const observation = animals.filter(a => a.health === 'Em Observação');
    const recovery = animals.filter(a => a.health === 'Em Recuperação');
    const sick = animals.filter(a => a.health === 'Doente');
    
    document.getElementById('healthyCount').textContent = healthy.length;
    document.getElementById('observationCount').textContent = observation.length;
    document.getElementById('recoveryCount').textContent = recovery.length;
    document.getElementById('sickCount').textContent = sick.length;
    
    displayHealthList('healthyList', healthy);
    displayHealthList('observationList', observation);
    displayHealthList('recoveryList', recovery);
    displayHealthList('sickList', sick);
}

function displayHealthList(elementId, animals) {
    const list = document.getElementById(elementId);
    if (!list) return;
    
    list.innerHTML = '';
    
    if (animals.length === 0) {
        list.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>Nenhum animal nesta categoria</p></div>';
        return;
    }
    
    animals.forEach(animal => {
        const item = document.createElement('div');
        item.className = 'health-animal-item';
        item.onclick = () => openUpdateHealthModal(animal.id);
        item.innerHTML = `
            <div class="health-animal-name">${animal.name}</div>
            <div class="health-animal-details">${animal.species} - ${animal.code} - ${animal.age} anos</div>
        `;
        list.appendChild(item);
    });
}

function openUpdateHealthModal(animalId) {
    const animals = getAnimals();
    const animal = animals.find(a => a.id === animalId);
    
    if (!animal) return;
    
    document.getElementById('updateHealthAnimalId').value = animal.id;
    document.getElementById('updateHealthAnimalName').textContent = animal.name;
    document.getElementById('updateHealthAnimalDetails').textContent = `${animal.species} - ${animal.code}`;
    
    const currentStatusDiv = document.getElementById('updateHealthCurrentStatus');
    const healthClass = animal.health.toLowerCase()
        .replace('saudável', 'healthy')
        .replace('em observação', 'observation')
        .replace('em recuperação', 'recovery')
        .replace('doente', 'sick');
    
    currentStatusDiv.className = `current-status health-badge ${healthClass}`;
    currentStatusDiv.textContent = animal.health;
    
    document.getElementById('newHealthStatus').value = animal.health;
    document.getElementById('healthNotes').value = '';
    
    document.getElementById('updateHealthModal').classList.add('active');
}

function closeUpdateHealthModal() {
    document.getElementById('updateHealthModal').classList.remove('active');
}

function handleUpdateHealth(e) {
    e.preventDefault();
    
    const animals = getAnimals();
    const animalId = document.getElementById('updateHealthAnimalId').value;
    const newStatus = document.getElementById('newHealthStatus').value;
    const notes = document.getElementById('healthNotes').value;
    
    const animal = animals.find(a => a.id === animalId);
    if (!animal) {
        alert('Animal não encontrado!');
        return;
    }
    
    const oldStatus = animal.health;
    animal.health = newStatus;
    saveAnimals(animals);
    
    const activityMessage = `Status de saúde atualizado: ${animal.name} de "${oldStatus}" para "${newStatus}"${notes ? ' - ' + notes : ''}`;
    addActivity(activityMessage);
    
    closeUpdateHealthModal();
    loadHealthSections();
    
    alert('Status de saúde atualizado com sucesso!');
}

window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.classList.remove('active');
        }
    });
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.active');
        modals.forEach(modal => {
            modal.classList.remove('active');
        });
    }
});