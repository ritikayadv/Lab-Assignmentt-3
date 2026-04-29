const eventForm = document.getElementById('event-form');
const eventList = document.getElementById('event-list');
const keyDisplay = document.getElementById('key-display');
const clearBtn = document.getElementById('clear-all');
const sampleBtn = document.getElementById('add-sample');


eventForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const date = document.getElementById('date').value;
    const category = document.getElementById('category').value;
    const desc = document.getElementById('description').value;

    createEventCard(title, date, category, desc);
    eventForm.reset();
});


function createEventCard(title, date, category, desc) {
    const card = document.createElement('div');
    card.className = 'event-item';
    
    card.innerHTML = `
        <button class="delete-btn">×</button>
        <h3>${title}</h3>
        <p> ${date}</p>
        <span class="badge">${category}</span>
        <p>${desc}</p>
    `;


    card.querySelector('.delete-btn').addEventListener('click', () => {
        card.remove();
    });

    eventList.appendChild(card);
}


clearBtn.addEventListener('click', () => {
    eventList.innerHTML = '';
});

function clearEvents() {
    eventList.innerHTML = '';
}


/* SAMPLE EVENTS */
function addSampleEvents() {
  clearEvents();

  const samples = [
    {
      title: "Tech Conference",
      date: "2026-03-12",
      category: "Conference",
      desc: "Annual tech meetup"
    },
    {
      title: "AI Workshop",
      date: "2026-04-02",
      category: "Workshop",
      desc: "Hands-on AI training"
    },
    {
      title: "Startup Meetup",
      date: "2026-05-18",
      category: "Meetup",
      desc: "Networking event"
    }
  ];
  
  samples.forEach(e =>
    createEventCard(e.title, e.date, e.category, e.desc)
  );
}


document.addEventListener('keydown', (e) => {
    keyDisplay.textContent = e.key;
});

sampleBtn.addEventListener('click', addSampleEvents);