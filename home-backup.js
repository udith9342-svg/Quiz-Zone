const startButton = document.getElementById('startButton');
const statusText = document.getElementById('status');

startButton.addEventListener('click', () => {
  statusText.textContent = 'Great! The quiz questions will be added by the team soon.';
});
