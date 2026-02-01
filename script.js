// State Management
let currentDate = new Date();
let events = [
    {
        id: 1,
        name: "Techno Underground",
        date: new Date(2026, 1, 15, 22, 0),
        location: "The Warehouse, Brooklyn",
        description: "Deep techno vibes with international DJs. Experience the underground sound that defined a generation.",
        icon: "🎵",
        attendees: 247
    },
    {
        id: 2,
        name: "Neon Dreams Festival",
        date: new Date(2026, 1, 22, 20, 0),
        location: "Electric Gardens",
        description: "Three stages, 24 hours of non-stop electronic music. Bring your crew and your best glow sticks.",
        icon: "🌈",
        attendees: 892
    },
    {
        id: 3,
        name: "Afterhours Session",
        date: new Date(2026, 1, 8, 23, 30),
        location: "Secret Location (RSVP for address)",
        description: "Intimate gathering for true music lovers. Limited capacity.",
        icon: "✨",
        attendees: 89
    }
];

let selectedIcon = '🎵';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCalendar();
    renderEvents();
});

// Calendar Functions
function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Update header
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const grid = document.getElementById('calendarGrid');
    grid.innerHTML = '';
    
    // Day headers
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-day-header';
        header.textContent = day;
        header.style.fontWeight = '600';
        header.style.color = 'var(--text-secondary)';
        header.style.textAlign = 'center';
        header.style.padding = '0.5rem';
        grid.appendChild(header);
    });
    
    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement('div');
        grid.appendChild(empty);
    }
    
    // Calendar days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'calendar-day';
        
        const dayDate = new Date(year, month, day);
        const dayEvents = events.filter(e => 
            e.date.getDate() === day && 
            e.date.getMonth() === month && 
            e.date.getFullYear() === year
        );
        
        if (dayEvents.length > 0) {
            dayDiv.classList.add('has-event');
        }
        
        dayDiv.innerHTML = `
            <span class="day-number">${day}</span>
            ${dayEvents.length > 0 ? `<span class="day-events">${dayEvents.length} event${dayEvents.length > 1 ? 's' : ''}</span>` : ''}
        `;
        
        if (dayEvents.length > 0) {
            dayDiv.onclick = () => showEventModal(dayEvents[0]);
        }
        
        grid.appendChild(dayDiv);
    }
}

function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

// Event Functions
function renderEvents() {
    const grid = document.getElementById('eventsGrid');
    grid.innerHTML = '';
    
    events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="event-icon">${event.icon}</div>
            <h3 class="event-title">${event.name}</h3>
            <div class="event-meta">
                <div>📅 ${formatDate(event.date)}</div>
                <div>📍 ${event.location}</div>
                <div>👥 ${event.attendees} attending</div>
            </div>
            <p class="event-description">${event.description}</p>
            <div class="event-actions">
                <button class="btn-small btn-rsvp" onclick="rsvpEvent(${event.id})">RSVP</button>
                <button class="btn-small btn-invite" onclick="showInviteModal(${event.id})">Invite Friends</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function formatDate(date) {
    const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return date.toLocaleDateString('en-US', options);
}

// Modal Functions
function showCreateModal() {
    document.getElementById('createModal').classList.add('active');
    // Set default date to next Saturday at 10 PM
    const nextSaturday = new Date();
    nextSaturday.setDate(nextSaturday.getDate() + ((6 - nextSaturday.getDay() + 7) % 7 || 7));
    nextSaturday.setHours(22, 0);
    document.getElementById('eventDate').value = nextSaturday.toISOString().slice(0, 16);
}

function hideCreateModal() {
    document.getElementById('createModal').classList.remove('active');
}

function showEventModal(event) {
    const modal = document.getElementById('eventModal');
    const detail = document.getElementById('eventDetail');
    
    detail.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 5rem; margin-bottom: 1rem;">${event.icon}</div>
            <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${event.name}</h2>
            <div style="display: flex; flex-direction: column; gap: 1rem; margin: 2rem 0; color: var(--text-secondary);">
                <div style="font-size: 1.2rem;">📅 ${formatDate(event.date)}</div>
                <div style="font-size: 1.2rem;">📍 ${event.location}</div>
                <div style="font-size: 1.2rem;">👥 ${event.attendees} attending</div>
            </div>
            <p style="font-size: 1.1rem; line-height: 1.8; margin: 2rem 0; color: var(--text-secondary);">${event.description}</p>
            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                <button class="btn-primary" onclick="rsvpEvent(${event.id})">RSVP Now</button>
                <button class="btn-secondary" onclick="hideEventModal(); showInviteModal(${event.id})">Invite Friends</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function hideEventModal() {
    document.getElementById('eventModal').classList.remove('active');
}

function showInviteModal(eventId) {
    const event = events.find(e => e.id === eventId);
    if (event) {
        document.getElementById('shareLink').value = `https://ravehub.app/event/${event.id}`;
    }
    document.getElementById('inviteModal').classList.add('active');
}

function hideInviteModal() {
    document.getElementById('inviteModal').classList.remove('active');
}

// Icon Selection
function selectIcon(icon) {
    selectedIcon = icon;
    document.getElementById('eventIcon').value = icon;
    document.querySelectorAll('.icon-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    event.target.classList.add('selected');
}

// Create Event
function createEvent(e) {
    e.preventDefault();
    
    const newEvent = {
        id: events.length + 1,
        name: document.getElementById('eventName').value,
        date: new Date(document.getElementById('eventDate').value),
        location: document.getElementById('eventLocation').value,
        description: document.getElementById('eventDescription').value,
        icon: selectedIcon,
        attendees: 1
    };
    
    events.push(newEvent);
    
    // Show success animation
    const modal = document.getElementById('createModal');
    const content = modal.querySelector('.modal-content');
    content.style.animation = 'slideDown 0.3s';
    
    setTimeout(() => {
        hideCreateModal();
        renderCalendar();
        renderEvents();
        
        // Reset form
        document.getElementById('createEventForm').reset();
        selectedIcon = '🎵';
        
        // Show success message
        alert(`✨ Event "${newEvent.name}" created successfully!`);
    }, 300);
}

// RSVP Function
function rsvpEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    if (event) {
        event.attendees++;
        renderEvents();
        
        // Show success
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, var(--secondary), var(--primary));
            padding: 2rem 3rem;
            border-radius: 20px;
            font-size: 1.5rem;
            font-weight: 600;
            z-index: 3000;
            animation: fadeIn 0.3s;
        `;
        message.textContent = `✅ You're going to ${event.name}!`;
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'fadeOut 0.3s';
            setTimeout(() => message.remove(), 300);
        }, 2000);
    }
}

// Invite Functions
function copyLink() {
    const linkInput = document.getElementById('shareLink');
    linkInput.select();
    document.execCommand('copy');
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => {
        btn.textContent = originalText;
    }, 2000);
}

function sendInvite() {
    const email = document.getElementById('inviteEmail').value;
    if (email) {
        alert(`📧 Invite sent to ${email}!`);
        document.getElementById('inviteEmail').value = '';
    }
}

// Smooth Scroll
function scrollToCalendar() {
    document.getElementById('calendar').scrollIntoView({ behavior: 'smooth' });
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideDown {
        from { transform: translateY(0); }
        to { transform: translateY(100px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Close modals on outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}
