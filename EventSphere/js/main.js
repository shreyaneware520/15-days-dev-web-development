function detailsUrl(event) {
  return 'event.html?id=' + encodeURIComponent(event.id);
}

function renderHome() {
  const featured = events[0];
  const featureLink = document.querySelector('#featured');
  featureLink.href = detailsUrl(featured);
  featureLink.textContent = featured.title + ' · ' + featured.date + ' ↗';

  const grid = document.querySelector('#events');
  const template = document.querySelector('#card');

  for (const event of events) {
    const card = template.content.firstElementChild.cloneNode(true);
    card.href = detailsUrl(event);
    card.querySelector('img').src = 'assets/' + event.id + '.svg';
    card.querySelector('.date').textContent = event.date;
    card.querySelector('.category').textContent = event.category;
    card.querySelector('h3').textContent = event.title;
    card.querySelector('.time').textContent = event.time;
    card.querySelector('.venue').textContent = event.venue;
    grid.append(card);
  }
}

function renderDetails() {
  const id = new URLSearchParams(location.search).get('id');
  const event = events.find(item => item.id === id);
  if (!event) {
    document.querySelector('#missing').hidden = false;
    return;
  }

  document.title = event.title + ' | EventSphere';
  document.querySelector('#details').hidden = false;
  document.querySelector('#poster').src = 'assets/' + event.id + '.svg';
  document.querySelector('h1').textContent = event.title;
  document.querySelector('.category').textContent = event.category;
  document.querySelector('.date').textContent = event.date + ' 2027';
  document.querySelector('.time').textContent = event.time;
  document.querySelector('.venue').textContent = event.venue;
  document.querySelector('#description').textContent = event.description;

  setupRegistration(event.title);
}

function setupRegistration(title) {
  const form = document.querySelector('form');
  const result = document.querySelector('#result');

  // Required selects provide native validation and allow fictional values only.
  form.addEventListener('submit', action => {
    action.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.querySelector('#participant').value;
    result.textContent = 'Demo complete for ' + name + ' at ' + title +
      '. No data was saved or sent, and no seat was reserved.';
  });

  form.addEventListener('change', () => {
    result.textContent = '';
  });
}

if (document.querySelector('#events')) renderHome();
if (document.querySelector('#details')) renderDetails();
