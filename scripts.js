// Without this script the button is a plain link to the PDF.
const resume = document.getElementById('resume');

document.getElementById('open-resume').addEventListener('click', e => {
  e.preventDefault();
  resume.showModal();
});

// The dialog has no padding, so a click on the dialog itself is a click on the backdrop.
resume.addEventListener('click', e => {
  if (e.target === resume) resume.close();
});

// The terminal: each command replaces the screen, so it never has to scroll.
const output = document.getElementById('screen');
const promptForm = document.getElementById('prompt');
const profile = [...output.children];
const line = (text, cls = '') => Object.assign(document.createElement('p'), { textContent: text, className: cls });
const pages = ['work', 'projects', 'skills', 'about', 'contact'];
const answers = {
  help: ['whoami', 'cat profile.json', 'resume', pages.join(', '), 'sudo hire michael'],
  whoami: ['michael_herrera'],
  'sudo hire michael': ['Permission granted. Opening contact...'],
};

promptForm.hidden = false;
promptForm.addEventListener('submit', e => {
  e.preventDefault();
  const input = promptForm.querySelector('input');
  const command = input.value.trim().toLowerCase();
  input.value = '';
  if (!command) return;
  if (command === 'cat profile.json') return output.replaceChildren(...profile);
  const page = pages.find(name => name === command);
  const answer = Object.hasOwn(answers, command) ? answers[command]
    : page ? [`Opening ${page}...`]
    : command === 'resume' ? ['Opening resume...']
    : ['Command not found. Type help.'];
  output.replaceChildren(line(command.slice(0, 30), 'cmd'), ...answer.map(text => line(text)));
  if (command === 'resume') resume.showModal();
  if (page) location.href = page + '.html';
  if (command === 'sudo hire michael') setTimeout(() => { location.href = 'contact.html'; }, 900);
});
