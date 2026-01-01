// Shared functions across pages

// Load featured events on homepage
function loadFeaturedEvents() {
    const featuredEventsContainer = document.getElementById('featuredEvents');
    
    // In a real app, this would be an API call
    const mockEvents = [
        {
            id: 1,
            title: "Tech Conference 2023",
            date: "2023-11-15",
            time: "09:00",
            location: "San Francisco, CA",
            description: "Annual tech conference featuring industry leaders",
            image: "http://static.photos/technology/640x360/1",
            attendees: 125
        },
        {
            id: 2,
            title: "Music Festival",
            date: "2023-12-05",
            time: "12:00",
            location: "Austin, TX",
            description: "Weekend of live music and fun",
            image: "http://static.photos/music/640x360/2",
            attendees: 350
        },
        {
            id: 3,
            title: "Startup Networking",
            date: "2023-11-22",
            time: "18:00",
            location: "New York, NY",
            description: "Connect with investors and entrepreneurs",
            image: "http://static.photos/office/640x360/3",
            attendees: 80
        }
    ];

    featuredEventsContainer.innerHTML = mockEvents.map(event => `
        <div class="event-card bg-white rounded-xl overflow-hidden shadow-md">
            <img src="${event.image}" alt="${event.title}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-bold">${event.title}</h3>
                    <span class="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">${event.attendees} attending</span>
                </div>
                <div class="flex items-center text-gray-500 mb-2">
                    <i data-feather="calendar" class="w-4 h-4 mr-2"></i>
                    <span>${new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div class="flex items-center text-gray-500 mb-4">
                    <i data-feather="map-pin" class="w-4 h-4 mr-2"></i>
                    <span>${event.location}</span>
                </div>
                <p class="text-gray-600 mb-4 line-clamp-2">${event.description}</p>
                <div class="flex justify-between items-center">
                    <a href="event.html?id=${event.id}" class="text-primary hover:underline">View Details</a>
                    <a href="rsvp.html?id=${event.id}" class="bg-primary text-white px-4 py-2 rounded-full text-sm hover:bg-primary/90 transition">RSVP</a>
                </div>
            </div>
        </div>
    `).join('');

    feather.replace();
}

// Initialize date pickers
function initDatePickers() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            const today = new Date().toISOString().split('T')[0];
            input.min = today;
            input.value = today;
        }
    });
}

// Initialize time pickers
function initTimePickers() {
    const timeInputs = document.querySelectorAll('input[type="time"]');
    timeInputs.forEach(input => {
        if (!input.value) {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            input.value = `${hours}:${minutes}`;
        }
    });
}

// Format date for display
function formatDateForDisplay(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Initialize any page
document.addEventListener('DOMContentLoaded', function() {
    initDatePickers();
    initTimePickers();
    feather.replace();
    // Enhance form submission UX when the create event form exists
    if (document.getElementById('eventForm') && document.getElementById('createSubmitBtn')) {
        enhanceFormSubmit('eventForm', 'createSubmitBtn');
    }
    // Enhance RSVP form UX if present
    if (document.getElementById('rsvpForm') && document.getElementById('rsvpSubmitBtn')) {
        enhanceFormSubmit('rsvpForm', 'rsvpSubmitBtn');
    }
    // Initialize location manager if create form includes location controls
    if (document.getElementById('eventLocation')) {
        try { initLocationManager(); } catch (e) { console.warn('Location manager init failed', e); }
    }
});

// Adds a loading state and prevents double submissions for a form
function enhanceFormSubmit(formId, btnId) {
    const form = document.getElementById(formId);
    const btn = document.getElementById(btnId);
    if (!form || !btn) return;
    const btnText = btn.querySelector('.btn-text');
    const spinner = btn.querySelector('.btn-spinner');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (btn.disabled) return;
        btn.disabled = true;
        spinner.classList.remove('hidden');
        if (btnText) btnText.textContent = 'Creating...';

        // Simulated async submit; replace with real fetch()/XHR in a real app
        setTimeout(() => {
            // Save the form data locally so the event page can read it (demo only)
            try {
                if (formId === 'eventForm') {
                    const title = (document.getElementById('eventTitle') || {}).value || '';
                    const date = (document.getElementById('eventDate') || {}).value || '';
                    const time = (document.getElementById('eventTime') || {}).value || '';
                    const locationInput = (document.getElementById('eventLocation') || {}).value || '';
                    const description = (document.getElementById('eventDescription') || {}).value || '';
                    const hostedBy = (document.getElementById('eventHostedBy') || {}).value || '';
                    const agenda = (document.getElementById('eventAgenda') || {}).value || '';
                    const rsvpType = (document.querySelector('input[name="rsvpType"]:checked') || {}).value || 'simple';
                    const attendeesRaw = (document.getElementById('eventAttendees') || {}).value || '';
                    const attendees = (function(v){ const n = parseInt(String(v).trim(),10); return Number.isFinite(n) && n >= 0 ? n : 0; })(attendeesRaw);
                    const image = (document.getElementById('imagePreview') || {}).src || '';

                    // Try to gather saved locations if available
                    const savedLocations = (function() {
                        try {
                            return JSON.parse(localStorage.getItem('rsvp_locationHistory') || '[]');
                        } catch (e) {
                            return [];
                        }
                    })();

                    const ev = {
                        title,
                        date,
                        time,
                        location: locationInput || (savedLocations[0] || ''),
                        locations: savedLocations,
                        description,
                        hostedBy,
                        agenda,
                        rsvpType,
                        attendees,
                        image
                    };
                    localStorage.setItem('rsvp_lastEvent', JSON.stringify(ev));
                }
            } catch (e) {
                console.warn('Could not save event to localStorage', e);
            }

            // In a real application, check server response before redirecting
            window.location.href = 'event.html?id=new';
        }, 800);
    });
}

// --- Authentication helpers (client-side demo using localStorage) ---

async function hashPassword(password) {
    const enc = new TextEncoder();
    const data = enc.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem('rsvp_users') || '[]');
    } catch (e) {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem('rsvp_users', JSON.stringify(users));
}

async function registerUser(e) {
    e.preventDefault();
    const name = (document.getElementById('regName') || {}).value?.trim();
    const email = (document.getElementById('regEmail') || {}).value?.trim().toLowerCase();
    const pass = (document.getElementById('regPassword') || {}).value || '';
    const confirm = (document.getElementById('regConfirm') || {}).value || '';

    if (!name || !email || !pass) return alert('Please fill all registration fields.');
    if (pass.length < 6) return alert('Password must be at least 6 characters.');
    if (pass !== confirm) return alert('Passwords do not match.');

    const users = getUsers();
    if (users.find(u => u.email === email)) return alert('An account with this email already exists.');

    const hashed = await hashPassword(pass);
    const user = { id: Date.now(), name, email, passwordHash: hashed };
    users.push(user);
    saveUsers(users);
    alert('Account created. You can now sign in.');
    showTab('login');
    document.getElementById('registerForm').reset();
}

async function loginUser(e) {
    e.preventDefault();
    const email = (document.getElementById('loginEmail') || {}).value?.trim().toLowerCase();
    const pass = (document.getElementById('loginPassword') || {}).value || '';

    if (!email || !pass) return alert('Please enter email and password.');

    const users = getUsers();
    const existing = users.find(u => u.email === email);
    if (!existing) return alert('No account found with that email.');

    const hashed = await hashPassword(pass);
    if (hashed !== existing.passwordHash) return alert('Invalid password.');

    // Store current session (demo only)
    localStorage.setItem('rsvp_currentUser', JSON.stringify({ id: existing.id, name: existing.name, email: existing.email }));
    alert('Login successful. Redirecting...');
    window.location.href = 'index.html';
}

function togglePasswordInput(inputId) {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.type = el.type === 'password' ? 'text' : 'password';
}

function showTab(name) {
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === name));
}

// --- Location history manager for create event page ---
function getLocationHistory() {
    try {
        return JSON.parse(localStorage.getItem('rsvp_locationHistory') || '[]');
    } catch (e) {
        return [];
    }
}

function saveLocationHistory(list) {
    try {
        localStorage.setItem('rsvp_locationHistory', JSON.stringify(list));
    } catch (e) {
        console.warn('Could not save location history', e);
    }
}

function renderLocationList() {
    const ul = document.getElementById('locationList');
    if (!ul) return;
    const list = getLocationHistory();
    ul.innerHTML = '';
    list.forEach((loc, i) => {
        const li = document.createElement('li');
        li.className = 'flex items-center justify-between bg-gray-50 border border-gray-200 px-3 py-2 rounded-lg';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-left flex-1 text-sm text-gray-800';
        btn.textContent = loc;
        btn.addEventListener('click', () => {
            const input = document.getElementById('eventLocation');
            if (input) input.value = loc;
            // update maps link when a saved location is chosen
            try { if (typeof updateMapsLink === 'function') updateMapsLink(); } catch (e) { }
        });

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'ml-3 text-sm text-red-600 hover:underline';
        del.textContent = 'Remove';
        del.addEventListener('click', () => {
            const newList = getLocationHistory().filter((_, idx) => idx !== i);
            saveLocationHistory(newList);
            renderLocationList();
        });

        li.appendChild(btn);
        li.appendChild(del);
        ul.appendChild(li);
    });
}

// Update the 'Open in Maps' link based on the current location input
function updateMapsLink() {
    const input = document.getElementById('eventLocation');
    const mapBtn = document.getElementById('openMapsBtn');
    if (!mapBtn) return;
    const q = (input && input.value) ? input.value.trim() : '';
    if (q) {
        mapBtn.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
        mapBtn.classList.remove('opacity-50');
        mapBtn.removeAttribute('aria-disabled');
    } else {
        mapBtn.href = '#';
        mapBtn.classList.add('opacity-50');
        mapBtn.setAttribute('aria-disabled', 'true');
    }
}

function initLocationManager() {
    const addBtn = document.getElementById('addLocationBtn');
    const clearBtn = document.getElementById('clearLocationsBtn');
    const input = document.getElementById('eventLocation');
    if (!input) return;

    // If the location input is prefilled (e.g., Kishkinda University...), add it to history automatically
    (function autoAddPrefill() {
        try {
            const initial = input.value?.trim();
            if (!initial) return;
            const list = getLocationHistory();
            if (!list.includes(initial)) {
                list.unshift(initial);
                saveLocationHistory(list.slice(0, 10));
            }
        } catch (e) {
            console.warn('Auto-add prefilled location failed', e);
        }
    })();

    if (addBtn) addBtn.addEventListener('click', () => {
        const val = input.value.trim();
        if (!val) return alert('Enter a location to add.');
        const list = getLocationHistory();
        // Avoid duplicates
        if (!list.includes(val)) {
            list.unshift(val);
            // Keep the recent 10
            saveLocationHistory(list.slice(0, 10));
            renderLocationList();
        } else {
            alert('Location already saved.');
        }
    });

    if (clearBtn) clearBtn.addEventListener('click', () => {
        if (!confirm('Clear all saved locations?')) return;
        saveLocationHistory([]);
        renderLocationList();
    });

    // Render existing
    renderLocationList();
    // Keep maps link in sync with input
    try { updateMapsLink(); } catch (e) {}
    input.addEventListener('input', updateMapsLink);
}

// Attach auth handlers when auth page is present
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) loginForm.addEventListener('submit', loginUser);
    if (registerForm) registerForm.addEventListener('submit', registerUser);

    document.querySelectorAll('.tab').forEach(btn => btn.addEventListener('click', function() {
        showTab(this.dataset.tab);
    }));

    const loginToggle = document.getElementById('loginToggle');
    if (loginToggle) loginToggle.addEventListener('click', () => togglePasswordInput('loginPassword'));
    const regToggle = document.getElementById('regToggle');
    if (regToggle) regToggle.addEventListener('click', () => { togglePasswordInput('regPassword'); togglePasswordInput('regConfirm'); });
});