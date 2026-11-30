const factButton = document.getElementById('fact-btn');
const factDisplay = document.getElementById('fact-display');
const outdoorFacts = [
  'Iowa has over 18,000 miles of fishable rivers and streams.',
  'Metal detecting after a light rain improves ground conductivity and target depth.',
  'Early morning and dusk are prime feeding windows for bass and walleye.'];

let currentFactIndex = 0;
if (factButton && factDisplay) {factButton.addEventListener('click', () => {factDisplay.textContent = outdoorFacts[currentFactIndex];
currentFactIndex = (currentFactIndex + 1) % outdoorFacts.length;});}
const messageTextarea = document.getElementById('sender-message');
const charCounter = document.getElementById('char-counter');
if (messageTextarea && charCounter) {messageTextarea.addEventListener('input', () => {const length = messageTextarea.value.length;
charCounter.textContent = `${length} character${length === 1 ? '' : 's'} typed`;
if (length === 0) { messageTextarea.style.backgroundColor = '#ffffff';
charCounter.style.color = '#002056';} else if (length < 20) {messageTextarea.style.backgroundColor = '#f2fbfa';
charCounter.style.color = '#120495';} else {
messageTextarea.style.backgroundColor = '#e6f4f3';
charCounter.style.color = '#0b5e3b';}});

const hobbyInput = document.getElementById('new-hobby-input');
const addHobbyButton = document.getElementById('add-hobby-btn');
const hobbyList = document.getElementById('hobby-list');

function attachRemoveButton(listItem) {const removeBtn = document.createElement('button');
removeBtn.type = 'button';
removeBtn.textContent = '×';
removeBtn.className = 'remove-hobby-btn';
removeBtn.setAttribute('aria-label', `Remove ${listItem.firstChild.textContent.trim()}`);

removeBtn.addEventListener('click', () => {
listItem.remove();});

  listItem.appendChild(removeBtn);}

if (hobbyList) {
  Array.from(hobbyList.children).forEach((existingItem) => {
    attachRemoveButton(existingItem);});}

if (addHobbyButton && hobbyInput && hobbyList) {
  addHobbyButton.addEventListener('click', () => {
    const hobbyText = hobbyInput.value.trim();
    if (hobbyText === '') return;

    const newItem = document.createElement('li');
    newItem.textContent = hobbyText;
    attachRemoveButton(newItem);

    hobbyList.appendChild(newItem);
    hobbyInput.value = '';
    hobbyInput.focus();});}

const contactForm = document.getElementById('contact-form');

if (contactForm) {contactForm.addEventListener('submit', (event) => {
let isValid = true;

const nameInput = document.getElementById('sender-name');
const nameError = document.getElementById('name-error');
if (nameInput.value.trim() === '') {
nameInput.setAttribute('aria-invalid', 'true');
nameError.textContent = 'Please enter your name.';
isValid = false;} else {nameInput.removeAttribute('aria-invalid');
    nameError.textContent = '';}
const emailInput = document.getElementById('sender-email');
const emailError = document.getElementById('email-error');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(emailInput.value.trim())) {emailInput.setAttribute('aria-invalid', 'true');
emailError.textContent = 'Please enter a valid email address.';
isValid = false;} else {emailInput.removeAttribute('aria-invalid');
emailError.textContent = '';}
const messageError = document.getElementById('message-error');
if (messageTextarea.value.trim() === '') {
messageTextarea.setAttribute('aria-invalid', 'true');
messageError.textContent = 'Please enter a message.';
isValid = false;} else {messageTextarea.removeAttribute('aria-invalid');
    messageError.textContent = '';}
if (!isValid) {event.preventDefault();
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();}});}
