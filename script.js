const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.content-card[data-category]');

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove('active-filter');
        btn.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active-filter');
      button.setAttribute('aria-pressed', 'true');

      projectCards.forEach((card) => {
        const matches = selectedCategory === 'all' || card.dataset.category === selectedCategory;
        card.style.display = matches ? 'block' : 'none';
      });
    });
  });
}
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#sender-name');
const emailInput = document.querySelector('#sender-email');
const messageTextarea = document.querySelector('#sender-message');
const charCounter = document.querySelector('#char-counter');

function setFieldError(inputEl, errorEl, message) {
  inputEl.setAttribute('aria-invalid', 'true');
  errorEl.textContent = message;
}

function clearFieldError(inputEl, errorEl) {
  inputEl.removeAttribute('aria-invalid');
  errorEl.textContent = '';
}

if (contactForm && nameInput && emailInput && messageTextarea) {
  const nameError = document.querySelector('#name-error');
  const emailError = document.querySelector('#email-error');
  const messageError = document.querySelector('#message-error');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Clear errors immediately as the user corrects each field
  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') {
      clearFieldError(nameInput, nameError);
    }
  });

  emailInput.addEventListener('input', () => {
    if (emailPattern.test(emailInput.value.trim())) {
      clearFieldError(emailInput, emailError);
    }
  });

  messageTextarea.addEventListener('input', () => {
    const length = messageTextarea.value.length;
    if (charCounter) {
      charCounter.textContent = `${length} character${length === 1 ? '' : 's'} typed`;
      if (length === 0) {
        messageTextarea.style.backgroundColor = '#ffffff';
        charCounter.style.color = '#002056';
      } else if (length < 20) {
        messageTextarea.style.backgroundColor = '#f2fbfa';
        charCounter.style.color = '#120495';
      } else {
        messageTextarea.style.backgroundColor = '#e6f4f3';
        charCounter.style.color = '#0b5e3b';
      }
    }

    if (messageTextarea.value.trim() !== '') {
      clearFieldError(messageTextarea, messageError);
    }
  });

  contactForm.addEventListener('submit', (event) => {
    let isValid = true;

    if (nameInput.value.trim() === '') {
      setFieldError(nameInput, nameError, 'Please enter your name.');
      isValid = false;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    }

    if (messageTextarea.value.trim() === '') {
      setFieldError(messageTextarea, messageError, 'Please enter a message.');
      isValid = false;
    }

    if (!isValid) {
      event.preventDefault();
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
    }
  });
}
const weatherStatus = document.querySelector('#weather-status');
const refreshWeatherBtn = document.querySelector('#refresh-weather-btn');

async function fetchDubuqueWeather() {
  if (!weatherStatus) return;
  weatherStatus.textContent = 'Checking live Dubuque, IA weather...';

  try {
    const response = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=42.5006&longitude=-90.6646&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=mph'
    );

    if (!response.ok) {
      throw new Error(`Weather request failed (${response.status})`);
    }

    const data = await response.json();
    const temp = Math.round(data.current_weather.temperature);
    const wind = Math.round(data.current_weather.windspeed);

    weatherStatus.textContent = `Dubuque, IA: ${temp}°F with ${wind} mph winds — great day to plan an outdoor trip!`;
  } catch (error) {
    weatherStatus.textContent = 'Unable to load live weather right now. Please try refreshing again shortly.';
  }
}

if (weatherStatus) {
  fetchDubuqueWeather();
}

if (refreshWeatherBtn) {
  refreshWeatherBtn.addEventListener('click', fetchDubuqueWeather);
}
const factButton = document.querySelector('#fact-btn');
const factDisplay = document.querySelector('#fact-display');
const outdoorFacts = [
  'Iowa has over 18,000 miles of fishable rivers and streams.',
  'Metal detecting after a light rain improves ground conductivity and target depth.',
  'Early morning and dusk are prime feeding windows for bass and walleye.'
];
let currentFactIndex = 0;

if (factButton && factDisplay) {
  factButton.addEventListener('click', () => {
    factDisplay.textContent = outdoorFacts[currentFactIndex];
    currentFactIndex = (currentFactIndex + 1) % outdoorFacts.length;
  });
}
if (addHobbyButton && hobbyInput && hobbyList) {
  function addNewHobby() {
    const hobbyText = hobbyInput.value.trim();
    if (hobbyText === '') return;

    const newItem = document.createElement('li');
    newItem.textContent = hobbyText;
    attachRemoveButton(newItem);

    hobbyList.appendChild(newItem);
    hobbyInput.value = '';
    hobbyInput.focus();
  }

  addHobbyButton.addEventListener('click', addNewHobby);

  hobbyInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addNewHobby();
    }
  });
}

const hobbyInput = document.querySelector('#new-hobby-input');
const addHobbyButton = document.querySelector('#add-hobby-btn');
const hobbyList = document.querySelector('#hobby-list');

function attachRemoveButton(listItem) {
  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.textContent = '×';
  removeBtn.className = 'remove-hobby-btn';
  removeBtn.setAttribute('aria-label', `Remove ${listItem.firstChild.textContent.trim()}`);
  removeBtn.addEventListener('click', () => listItem.remove());
  listItem.appendChild(removeBtn);
}

if (hobbyList) {
  Array.from(hobbyList.children).forEach(attachRemoveButton);
}

if (addHobbyButton && hobbyInput && hobbyList) {
  addHobbyButton.addEventListener('click', () => {
    const hobbyText = hobbyInput.value.trim();
    if (hobbyText === '') return;

    const newItem = document.createElement('li');
    newItem.textContent = hobbyText;
    attachRemoveButton(newItem);

    hobbyList.appendChild(newItem);
    hobbyInput.value = '';
    hobbyInput.focus();
  });
}
