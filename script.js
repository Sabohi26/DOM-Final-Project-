// ----- DOM Methods Demo -----

const output = document.getElementById('output');

function logResult(label, message) {
  console.log(`[${label}] ${message}`);
  const line = document.createElement('p');
  line.innerHTML = `<strong>${label}:</strong> ${message}`;
  output.appendChild(line);
}

function runDemo() {
  output.innerHTML = ''; // clear previous run

  // 1. getElementById — selects ONE element by its unique id
  const title = document.getElementById('main-title');
  logResult(
    'getElementById',
    `Found &lt;${title.tagName.toLowerCase()}&gt; with text "${title.textContent}"`
  );

  // 2. getElementsByClassName — selects ALL elements sharing a class (returns a live HTMLCollection)
  const infos = document.getElementsByClassName('info');
  logResult('getElementsByClassName', `Found ${infos.length} element(s) with class "info"`);

  // 3. getElementsByTagName — selects ALL elements of a given tag (also a live HTMLCollection)
  const items = document.getElementsByTagName('li');
  logResult('getElementsByTagName', `Found ${items.length} &lt;li&gt; element(s)`);

  // 4. querySelector — selects the FIRST element matching a CSS selector
  const firstFruit = document.querySelector('.fruit');
  logResult('querySelector', `First .fruit element is "${firstFruit.textContent}"`);

  // 5. querySelectorAll — selects ALL elements matching a CSS selector (returns a static NodeList)
  const allFruits = document.querySelectorAll('.fruit');
  const names = [];
  allFruits.forEach(fruit => names.push(fruit.textContent));
  logResult('querySelectorAll', `All .fruit elements: ${names.join(', ')}`);

  // 6. innerHTML — reads or replaces an element's HTML content
  title.innerHTML = 'DOM Methods Demo <span class="check">✓ Updated</span>';
  logResult('innerHTML', 'Replaced #main-title\'s innerHTML with a checkmark span');
}

document.getElementById('runDemo').addEventListener('click', runDemo);
