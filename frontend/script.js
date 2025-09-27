document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mainNav = document.querySelector('.main-nav');
    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mainNav.style.display = mainNav.style.display === 'block' ? 'none' : 'block';
        });
    }

    // --- Page specific logic ---
    const page = document.body.className || document.title.split('|')[0].trim().toLowerCase();

    if (document.querySelector('.dashboard')) {
        initDashboard();
    }
    
    if (document.querySelector('.quiz-container')) {
        initQuiz();
    }
});


// =================================================================
// --- DASHBOARD LOGIC ---
// =================================================================

function initDashboard() {
    // --- Mock Data (in a real app, this would come from a server/API) ---
    const userData = {
        username: 'Mayank Acharya',
        level: 'Level 5 Recycler',
        ecoPoints: 1250,
        questsCompleted: 15
    };

    const quests = [
        { id: 1, icon: '💧', title: 'Take a 5-minute shower', points: 20, completed: true },
        { id: 2, icon: '♻️', title: 'Segregate waste for a day', points: 30, completed: true },
        { id: 3, icon: '💡', title: 'Use natural light instead of bulbs for 2 hours', points: 25, completed: false },
        { id: 4, icon: '🛍️', title: 'Use a reusable bag for shopping', points: 15, completed: false }
    ];

    const badges = [
        { id: 1, icon: '🌱', name: 'First Step', earned: true },
        { id: 2, icon: '♻️', name: 'Recycle Rookie', earned: true },
        { id: 3, icon: '💧', name: 'Water Saver', earned: true },
        { id: 4, icon: '🌳', name: 'Tree Planter', earned: false },
        { id: 5, icon: '⚡️', name: 'Energy Saver', earned: true },
        { id: 6, icon: '🌍', name: 'Planet Hero', earned: false }
    ];

    const leaderboardData = [
        { rank: 1, name: 'Dibyajeet Mohanty', points: 1500 },
        { rank: 2, name: 'Mayank Acharya', points: 1250 },
        { rank: 3, name: 'Jasmin', points: 1100 },
        { rank: 4, name: 'Ayush', points: 950 },
        { rank: 5, name: 'Prateek Das', points: 800 }
    ];


    // --- Functions to render dynamic content ---

    function renderUserProfile() {
        document.getElementById('username').textContent = userData.username;
        document.querySelector('.user-level').textContent = userData.level;
        document.getElementById('eco-points').textContent = userData.ecoPoints.toLocaleString();
        document.getElementById('quests-completed').textContent = userData.questsCompleted;
    }

    function renderQuests() {
        const container = document.getElementById('quests-container');
        if (!container) return;
        container.innerHTML = quests.map(quest => `
            <div class="quest-item">
                <div class="quest-icon">${quest.icon}</div>
                <div class="quest-details">
                    <p>${quest.title}</p>
                    <span>+${quest.points} Eco-Points</span>
                </div>
                <div class="quest-action">
                    <button class="btn ${quest.completed ? 'completed' : 'btn-primary'}" data-quest-id="${quest.id}" ${quest.completed ? 'disabled' : ''}>
                        ${quest.completed ? 'Done' : 'Complete'}
                    </button>
                </div>
            </div>
        `).join('');
    }

    function renderBadges() {
        const container = document.getElementById('badges-container');
        if (!container) return;
        container.innerHTML = badges.map(badge => `
            <div class="badge ${badge.earned ? 'earned' : ''}" title="${badge.name}">
                ${badge.icon}
                <span class="tooltip">${badge.name} ${badge.earned ? '(Earned)' : '(Locked)'}</span>
            </div>
        `).join('');
    }

    function renderLeaderboard() {
        const list = document.getElementById('leaderboard-list');
        if (!list) return;
        list.innerHTML = leaderboardData.map(user => `
            <li>
                <span class="rank">${user.rank}</span>
                <span class="name">${user.name}</span>
                <span class="points">${user.points.toLocaleString()} pts</span>
            </li>
        `).join('');
    }

    // --- Event Listeners ---
    const questsContainer = document.getElementById('quests-container');
    if (questsContainer) {
        questsContainer.addEventListener('click', function(e) {
            if (e.target.matches('.btn-primary')) {
                const button = e.target;
                const questId = parseInt(button.dataset.questId);
                const quest = quests.find(q => q.id === questId);

                if (quest) {
                    quest.completed = true;
                    userData.ecoPoints += quest.points;
                    userData.questsCompleted++;
                    
                    // Re-render to show updates
                    renderUserProfile();
                    renderQuests(); 
                }
            }
        });
    }

    // --- Initial Render ---
    renderUserProfile();
    renderQuests();
    renderBadges();
    renderLeaderboard();
}

// =================================================================
// --- QUIZ LOGIC ---
// =================================================================
function initQuiz() {
    const quizData = [
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Acid rain is mainly caused by emissions of:",
        "options": [
            "CO2",
            "SO2 and NOx",
            "O2",
            "Methane"
        ],
        "answer": "SO2 and NOx"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "The main source of ocean pollution is:",
        "options": [
            "Plastic waste",
            "Air pollution",
            "Earthquakes",
            "Deforestation"
        ],
        "answer": "Plastic waste"
    },
    {
        "question": "Which process reduces the amount of CO2 in the atmosphere?",
        "options": [
            "Deforestation",
            "Reforestation",
            "Burning coal",
            "Industrialization"
        ],
        "answer": "Reforestation"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which soil type is best for farming?",
        "options": [
            "Clay",
            "Sandy",
            "Loamy",
            "Rocky"
        ],
        "answer": "Loamy"
    },
    {
        "question": "Which of these is biodegradable?",
        "options": [
            "Plastic bottle",
            "Banana peel",
            "Glass jar",
            "Aluminum can"
        ],
        "answer": "Banana peel"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "What percentage of Earth\u2019s water is drinkable?",
        "options": [
            "10%",
            "5%",
            "1%",
            "25%"
        ],
        "answer": "1%"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "Which of these is a consequence of water pollution?",
        "options": [
            "Soil erosion",
            "Health problems",
            "Ozone depletion",
            "Volcanic eruptions"
        ],
        "answer": "Health problems"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which human activity contributes most to air pollution?",
        "options": [
            "Cycling",
            "Driving cars",
            "Walking",
            "Planting trees"
        ],
        "answer": "Driving cars"
    },
    {
        "question": "Which of the following is a fossil fuel?",
        "options": [
            "Wind",
            "Coal",
            "Solar",
            "Geothermal"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "The greenhouse effect is caused by:",
        "options": [
            "Ozone depletion",
            "Increase of greenhouse gases",
            "Earthquakes",
            "Volcanic eruptions"
        ],
        "answer": "Increase of greenhouse gases"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which of these animals is endangered?",
        "options": [
            "Tiger",
            "Cow",
            "Dog",
            "Goat"
        ],
        "answer": "Tiger"
    },
    {
        "question": "Which of the following is a non-renewable resource?",
        "options": [
            "Solar energy",
            "Coal",
            "Wind energy",
            "Hydropower"
        ],
        "answer": "Coal"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Which of the following is an effect of climate change?",
        "options": [
            "Melting glaciers",
            "Decrease in sea levels",
            "Cooling of planet",
            "Reduction in sunlight"
        ],
        "answer": "Melting glaciers"
    },
    {
        "question": "Which energy source is considered clean?",
        "options": [
            "Coal",
            "Natural Gas",
            "Wind",
            "Petroleum"
        ],
        "answer": "Wind"
    },
    {
        "question": "Deforestation mainly leads to:",
        "options": [
            "Increased biodiversity",
            "Soil erosion",
            "Rainfall increase",
            "Oxygen increase"
        ],
        "answer": "Soil erosion"
    },
    {
        "question": "Which gas is most responsible for global warming?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        "answer": "Carbon Dioxide"
    },
    {
        "question": "Which renewable energy comes from sunlight?",
        "options": [
            "Solar",
            "Wind",
            "Hydro",
            "Geothermal"
        ],
        "answer": "Solar"
    },
    {
        "question": "Which layer of the atmosphere contains the ozone layer?",
        "options": [
            "Troposphere",
            "Stratosphere",
            "Mesosphere",
            "Thermosphere"
        ],
        "answer": "Stratosphere"
    },
    {
        "question": "The main cause of global warming is:",
        "options": [
            "Ozone layer depletion",
            "Greenhouse gas emissions",
            "Volcanic eruptions",
            "Earthquakes"
        ],
        "answer": "Greenhouse gas emissions"
    },
    {
        "question": "Which gas is released during photosynthesis?",
        "options": [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Methane"
        ],
        "answer": "Oxygen"
    }
]

    let currentQuestion = 0;
    let score = 0;

    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options");
    const scoreText = document.getElementById("score");
    const nextBtn = document.getElementById("next-btn");

    function loadQuestion() {
        const q = quizData[currentQuestion];
        questionText.innerText = q.question;
        optionsContainer.innerHTML = "";
        
        q.options.forEach(option => {
            const btn = document.createElement("button");
            btn.innerText = option;
            btn.classList.add("option-btn");
            btn.addEventListener('click', () => checkAnswer(option, btn));
            optionsContainer.appendChild(btn);
        });

        scoreText.innerText = `Score: ${score}/${quizData.length}`;
        nextBtn.style.display = 'none';
    }

    function checkAnswer(selected, btn) {
        const correct = quizData[currentQuestion].answer;
        const allOptions = optionsContainer.querySelectorAll('.option-btn');

        allOptions.forEach(opt => {
            opt.disabled = true; 
            if (opt.innerText === correct) {
                opt.classList.add('correct');
            } else if (opt.innerText === selected) {
                 opt.classList.add('incorrect');
            }
        });

        if (selected === correct) {
            score++;
        }
        
        scoreText.innerText = `Score: ${score}/${quizData.length}`;
        nextBtn.style.display = 'block';
    }

    nextBtn.addEventListener('click', () => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            questionText.innerText = "🎉 Quiz Finished!";
            optionsContainer.innerHTML = `<p>Your final score is ${score} out of ${quizData.length}. Well done!</p>`;
            nextBtn.style.display = 'none';
        }
    });

    loadQuestion();
}
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.querySelector(".auth-form");

  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch("http://localhost:4000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        alert("✅ Signup successful!");
        
        window.location.href = "login.html";
      } else {
        alert("❌ " + (data.message || "Signup failed"));
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Error connecting to server");
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".auth-form");

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch("http://localhost:4000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
          alert("✅ Login successful!");
          
          window.location.href = "index.html";}
       
      } catch (err) {
        console.error(err);
        alert("⚠️ Error connecting to server");
      }
    });
  }
});

