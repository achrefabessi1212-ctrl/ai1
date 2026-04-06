// --- DOM Elements ---
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');

// Routine Elements
const routineInput = document.getElementById('routine-input');
const addRoutineBtn = document.getElementById('add-routine-btn');
const routineList = document.getElementById('routine-list');

// Ideas Elements
const ideaTitle = document.getElementById('idea-title');
const ideaDesc = document.getElementById('idea-desc');
const addIdeaBtn = document.getElementById('add-idea-btn');
const ideasGrid = document.getElementById('ideas-grid');

// Gym Elements
const gymExercise = document.getElementById('gym-exercise');
const gymSets = document.getElementById('gym-sets');
const gymReps = document.getElementById('gym-reps');
const gymWeight = document.getElementById('gym-weight');
const addGymBtn = document.getElementById('add-gym-btn');
const gymList = document.getElementById('gym-list');


// --- State Management (LocalStorage) ---
let routines = JSON.parse(localStorage.getItem('routines')) || [];
let ideas = JSON.parse(localStorage.getItem('ideas')) || [];
let gymLogs = JSON.parse(localStorage.getItem('gymLogs')) || [];

function saveData() {
    localStorage.setItem('routines', JSON.stringify(routines));
    localStorage.setItem('ideas', JSON.stringify(ideas));
    localStorage.setItem('gymLogs', JSON.stringify(gymLogs));
}

// --- Navigation Logic ---
navItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all
        navItems.forEach(nav => nav.classList.remove('active'));
        sections.forEach(sec => sec.classList.remove('active'));

        // Add active class to clicked
        item.classList.add('active');
        const targetId = item.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});


// --- Routine Logic ---
function renderRoutines() {
    routineList.innerHTML = '';
    routines.forEach((routine, index) => {
        const li = document.createElement('li');
        if (routine.completed) li.classList.add('completed');
        
        li.innerHTML = `
            <span style="cursor:pointer; flex: 1;" onclick="toggleRoutine(${index})">${routine.text}</span>
            <button class="delete-btn" onclick="deleteRoutine(${index})">X</button>
        `;
        routineList.appendChild(li);
    });
}

addRoutineBtn.addEventListener('click', () => {
    const text = routineInput.value.trim();
    if (text) {
        routines.push({ text, completed: false });
        routineInput.value = '';
        saveData();
        renderRoutines();
    }
});

routineInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addRoutineBtn.click();
});

window.toggleRoutine = (index) => {
    routines[index].completed = !routines[index].completed;
    saveData();
    renderRoutines();
};

window.deleteRoutine = (index) => {
    routines.splice(index, 1);
    saveData();
    renderRoutines();
};


// --- Ideas Logic ---
function renderIdeas() {
    ideasGrid.innerHTML = '';
    ideas.forEach((idea, index) => {
        const card = document.createElement('div');
        card.classList.add('idea-card');
        card.innerHTML = `
            <h3>${idea.title}</h3>
            <p>${idea.desc}</p>
            <button class="delete-btn" onclick="deleteIdea(${index})" style="align-self: flex-end; margin-top: 10px;">Remove</button>
        `;
        ideasGrid.appendChild(card);
    });
}

addIdeaBtn.addEventListener('click', () => {
    const title = ideaTitle.value.trim();
    const desc = ideaDesc.value.trim();
    
    if (title && desc) {
        ideas.push({ title, desc });
        ideaTitle.value = '';
        ideaDesc.value = '';
        saveData();
        renderIdeas();
    }
});

window.deleteIdea = (index) => {
    ideas.splice(index, 1);
    saveData();
    renderIdeas();
};


// --- Gym Logic ---
function renderGymLogs() {
    gymList.innerHTML = '';
    gymLogs.forEach((log, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${log.exercise}</td>
            <td>${log.sets}</td>
            <td>${log.reps}</td>
            <td>${log.weight}</td>
            <td>
                <button class="delete-btn" onclick="deleteGymLog(${index})">Delete</button>
            </td>
        `;
        gymList.appendChild(tr);
    });
}

addGymBtn.addEventListener('click', () => {
    const exercise = gymExercise.value.trim();
    const sets = gymSets.value.trim();
    const reps = gymReps.value.trim();
    const weight = gymWeight.value.trim();

    if (exercise && sets && reps && weight) {
        gymLogs.push({ exercise, sets, reps, weight });
        
        gymExercise.value = '';
        gymSets.value = '';
        gymReps.value = '';
        gymWeight.value = '';
        
        saveData();
        renderGymLogs();
    }
});

window.deleteGymLog = (index) => {
    gymLogs.splice(index, 1);
    saveData();
    renderGymLogs();
};


// --- Initial Render ---
renderRoutines();
renderIdeas();
renderGymLogs();
