let itinerary = [];

// 1. Add Place to List
function addToItinerary() {
    const name = document.getElementById('placeInput').value;
    const timeValue = document.getElementById('timeInput').value;
    const info = document.getElementById('ticketInfo').value;

    if (!name || !timeValue) {
        alert("Please enter a Place and Time!");
        return;
    }

    const item = { 
        name: name, 
        time: new Date(timeValue), 
        info: info 
    };

    itinerary.push(item);
    updateUI();
    fetchGooglePhoto(name);
    setReminder(item);
    
    // Clear inputs for next entry
    document.getElementById('placeInput').value = "";
    document.getElementById('timeInput').value = "";
    document.getElementById('ticketInfo').value = "";
}

// 2. Display the Cards
function updateUI() {
    const container = document.getElementById('places-container');
    container.innerHTML = ""; // Clear list

    itinerary.forEach((item) => {
        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <strong>📍 ${item.name}</strong><br>
            📅 ${item.time.toLocaleString()}<br>
            <small>🎟️ ${item.info || 'No extra notes'}</small>
        `;
        container.appendChild(card);
    });
}

// 3. Simple Route Optimization (By Time)
function optimizeRoute() {
    if (itinerary.length < 2) return alert("Add more places first!");
    
    // Sorts the array so the earliest time is first
    itinerary.sort((a, b) => a.time - b.time);
    updateUI();
    alert("Your tour route is now arranged by time!");
}

// 4. Get Photos from Google
function fetchGooglePhoto(placeName) {
    const service = new google.maps.places.PlacesService(document.createElement('div'));
    const request = { query: placeName, fields: ['photos'] };

    service.findPlaceFromQuery(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results[0].photos) {
            const url = results[0].photos[0].getUrl({maxWidth: 500});
            const img = document.createElement('img');
            img.src = url;
            document.getElementById('photos').prepend(img); // Newest photo on top
        }
    });
}

// 5. Setup Notification Reminder
function setReminder(item) {
    const now = Date.now();
    const eventTime = item.time.getTime();
    const reminderTime = eventTime - (15 * 60 * 1000); // 15 mins before

    if (reminderTime > now) {
        const delay = reminderTime - now;
        setTimeout(() => {
            alert(`TOUR REMINDER: ${item.name} starts in 15 minutes!\nNotes: ${item.info}`);
        }, delay);
    }
}

// Ask for notification permission on start
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}