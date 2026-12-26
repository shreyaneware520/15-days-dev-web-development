function detailsUrl(event) {
  return 'event.html?id=' + encodeURIComponent(event.id);
}

function makeFilterButton(label, value, isActive, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter-button';
  button.textContent = label;
  button.dataset.value = value;
  button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  button.addEventListener('click', onClick);
  return button;
}

function renderHome() {
  const featuredIds = ['battle-of-bands', 'codestorm', 'starlight-dj-night'];
  const featuredGrid = document.querySelector('#featuredEvents');
  if (featuredGrid) {
    for (const event of events.filter(item => featuredIds.includes(item.id))) {
      const card = document.createElement('article');
      card.className = 'featured-card';
      card.innerHTML =
        '<img src="assets/' + event.id + '.svg" alt="' + event.title + ' festival event">' +
        '<div class="featured-info">' +
        '<p class="category">' + event.category + '</p>' +
        '<h3>' + event.title + '</h3>' +
        '<p>' + event.date + '</p>' +
        '<p class="featured-venue">' + event.venue + '</p>' +
        '<a class="button featured-button" href="' + detailsUrl(event) + '">View Details →</a>' +
        '</div>';
      featuredGrid.append(card);
    }
  }

  const grid = document.querySelector('#events');
  const template = document.querySelector('#card');
  const search = document.querySelector('#eventSearch');
  const clearSearch = document.querySelector('#clearSearch');
  const categoryFilters = document.querySelector('#categoryFilters');
  const dateFilters = document.querySelector('#dateFilters');
  const noResults = document.querySelector('#noResults');
  const eventCount = document.querySelector('#eventCount');
  if (!grid || !template) return;

  let activeCategory = 'All Events';
  let activeDate = 'All Days';

  const categories = ['All Events', 'Music', 'Technology', 'Art & Creativity', 'Dance',
    'Entrepreneurship', 'Entertainment', 'Gaming', 'Photography', 'Quiz & Knowledge'];
  const dates = ['All Days', '12 February 2027', '13 February 2027', '14 February 2027'];

  function refresh() {
    const query = search ? search.value.trim().toLowerCase() : '';
    const filtered = events.filter(event =>
      (activeCategory === 'All Events' || event.category === activeCategory) &&
      (activeDate === 'All Days' || event.date === activeDate) &&
      (!query || event.title.toLowerCase().includes(query))
    );

    grid.replaceChildren();
    for (const event of filtered) {
      const card = template.content.firstElementChild.cloneNode(true);
      card.href = detailsUrl(event);
      card.querySelector('img').src = 'assets/' + event.id + '.svg';
      card.querySelector('img').alt = event.title + ' festival event';
      card.querySelector('.date').textContent = event.date;
      card.querySelector('.category').textContent = event.category;
      card.querySelector('h3').textContent = event.title;
      card.querySelector('.time').textContent = event.time;
      card.querySelector('.venue').textContent = event.venue;
      card.querySelector('.card-description').textContent = event.description;
      grid.append(card);
    }

    if (noResults) noResults.hidden = filtered.length !== 0;
    if (eventCount) eventCount.textContent = filtered.length + (filtered.length === 1 ? ' event' : ' events');
    if (clearSearch) clearSearch.hidden = query.length === 0;
  }

  if (categoryFilters) {
    for (const category of categories) {
      categoryFilters.append(makeFilterButton(category, category, category === activeCategory, () => {
        activeCategory = category;
        categoryFilters.querySelectorAll('button').forEach(button =>
          button.setAttribute('aria-pressed', button.dataset.value === activeCategory ? 'true' : 'false'));
        refresh();
      }));
    }
  }

  if (dateFilters) {
    for (const date of dates) {
      const label = date === 'All Days' ? date : date.replace(' February 2027', ' Feb');
      dateFilters.append(makeFilterButton(label, date, date === activeDate, () => {
        activeDate = date;
        dateFilters.querySelectorAll('button').forEach(button =>
          button.setAttribute('aria-pressed', button.dataset.value === activeDate ? 'true' : 'false'));
        refresh();
      }));
    }
  }

  if (search) search.addEventListener('input', refresh);
  if (clearSearch) clearSearch.addEventListener('click', () => {
    search.value = '';
    search.focus();
    refresh();
  });

  refresh();

  const featured = events[0];
  const featureLink = document.querySelector('#featured');
  if (featureLink) {
    featureLink.href = detailsUrl(featured);
    featureLink.textContent = featured.title + ' · ' + featured.date + ' ↗';
  }
}

function populateEventSelect(selectedId) {
  const select = document.querySelector('#eventSelect');
  if (!select) return;

  select.replaceChildren(new Option('Choose an event', ''));
  for (const event of events) {
    select.add(new Option(event.title, event.id));
  }
  if (selectedId) select.value = selectedId;
}

function renderDetails() {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const registerMode = params.get('mode') === 'register';
  const event = events.find(item => item.id === id);
  const details = document.querySelector('#details');

  populateEventSelect(event ? event.id : '');

  if (registerMode) {
    if (details) details.hidden = false;
    const article = document.querySelector('#eventArticle');
    if (article) article.hidden = true;
    if (details) details.classList.add('registration-only');
    document.title = 'Demo Registration | EventSphere';
  } else if (!event) {
    document.querySelector('#missing').hidden = false;
  } else {
    if (details) details.hidden = false;
    document.title = event.title + ' | EventSphere';
    document.querySelector('#poster').src = 'assets/' + event.id + '.svg';
    document.querySelector('#poster').alt = event.title + ' festival event';
    document.querySelector('#eventArticle h1').textContent = event.title;
    document.querySelector('#eventArticle .category').textContent = event.category;
    document.querySelector('#eventArticle .date').textContent = event.date;
    document.querySelector('#eventArticle .time').textContent = event.time;
    document.querySelector('#eventArticle .venue').textContent = event.venue;
    document.querySelector('#description').textContent = event.description;
  }

  setupRegistration();
}

function setupRegistration() {
  const form = document.querySelector('#registrationForm');
  const result = document.querySelector('#result');
  if (!form || !result) return;

  form.addEventListener('submit', action => {
    action.preventDefault();
    const name = form.querySelector('#participant');
    const email = form.querySelector('#email');
    const eventSelect = form.querySelector('#eventSelect');
    const year = form.querySelector('#year');
    let message = '';

    if (!name.value.trim()) message = 'Please enter your student full name.';
    else if (!email.value.trim()) message = 'Please enter your student email.';
    else if (!email.validity.valid) message = 'Please enter a valid email address.';
    else if (!eventSelect.value) message = 'Please select an event.';
    else if (!year.value) message = 'Please select your year of study.';

    if (message) {
      result.className = 'error';
      result.textContent = message;
      const firstInvalid = [name, email, eventSelect, year].find(control =>
        (control === name && !control.value.trim()) ||
        (control === email && (!control.value.trim() || !control.validity.valid)) ||
        (control === eventSelect && !control.value) ||
        (control === year && !control.value)
      );
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const selectedEvent = events.find(item => item.id === eventSelect.value);
    result.className = 'success';
    result.textContent = 'Thank you for your interest! Your demo registration for ' +
      selectedEvent.title + ' has been completed successfully.';
  });

  form.addEventListener('reset', () => {
    result.textContent = '';
    result.className = '';
  });
  form.addEventListener('input', () => {
    result.textContent = '';
    result.className = '';
  });
  form.addEventListener('change', () => {
    result.textContent = '';
    result.className = '';
  });
}

if (document.querySelector('#events')) renderHome();
if (document.querySelector('#details')) renderDetails();
