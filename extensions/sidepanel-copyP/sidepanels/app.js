/* window.nodeRequire = require;
delete window.require;
delete window.exports;
delete window.module; */
//const ks = require('node-key-sender');
//const robot = require("robotjs");

// Type "Hello World".
//robot.typeString("Hello World");

const mainEl = document.getElementById('main');
const showInputsButton = document.getElementById('showInputsButtonId');
let inputsVisible = false;

mainEl.addEventListener('click', (e) => {
  const button = e.target instanceof Element ? e.target.closest('button') : null;
  if (button && mainEl.contains(button) && button.id !== 'showInputsButtonId') {
    const inputEl = button.nextElementSibling;
    if (inputEl instanceof HTMLInputElement || inputEl instanceof HTMLTextAreaElement) {
      copyId(inputEl).catch(error => console.error('Could not copy text:', error));
    }
  }
});

async function copyId(el) {
  el.select();
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(el.value);
      return;
    } catch (error) {
      console.warn('Clipboard API failed; trying the legacy copy command.', error);
    }
  }

  if (!document.execCommand('copy')) {
    throw new Error('The browser could not copy the selected text.');
  }
}

const showInputs = () => {
  inputsVisible = !inputsVisible;
  document.querySelectorAll('input[type="text"], textarea').forEach(field => {
    field.style.width = inputsVisible ? 'auto' : '1px';
  });
};

showInputsButton.addEventListener('click', showInputs);
