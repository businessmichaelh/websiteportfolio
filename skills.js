// Picking a job lights the skills it uses and runs a cable to each group they are in.
const jobs = [...document.querySelectorAll('.jobs input')];
const proofs = [...document.querySelectorAll('.proof p')];
const groups = [...document.querySelectorAll('.groups section')];
const cables = document.querySelector('.cables');
const GAP = 11; // px between cables where they leave the job

function draw() {
  const job = jobs.find(input => input.checked);
  const uses = job.dataset.uses.split(', ');
  proofs.forEach((p, i) => p.classList.toggle('on', jobs[i] === job));
  for (const group of groups) {
    const skills = [...group.querySelectorAll('li')];
    skills.forEach(li => li.classList.toggle('on', uses.includes(li.textContent)));
    group.classList.toggle('on', skills.some(li => li.classList.contains('on')));
  }

  const box = cables.getBoundingClientRect();
  const middle = el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - box.top; };
  const used = groups.filter(group => group.classList.contains('on'));
  cables.replaceChildren(...used.map((group, i) => {
    const from = middle(job.parentElement) + (i - (used.length - 1) / 2) * GAP;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M0 ${from}C${box.width * 0.6} ${from} ${box.width * 0.4} ${middle(group)} ${box.width} ${middle(group)}`);
    path.setAttribute('pathLength', 1);
    path.style.setProperty('--c', getComputedStyle(group).getPropertyValue('--c'));
    return path;
  }));
}

jobs.forEach(input => input.addEventListener('change', draw));
// Also runs once at the start, and again when the font loads and moves the rows.
new ResizeObserver(draw).observe(document.querySelector('.groups'));
