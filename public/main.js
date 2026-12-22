'use strict';
const form = document.querySelector('#contact-form');
const list = document.querySelector('#contacts');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const feedback = document.querySelector('#feedback');
const add = document.querySelector('.adicionar');
const update = document.querySelector('.alterar');
const cancel = document.querySelector('.cancelar');
let contacts = [];
let nextId = 1;
let editing = null;

function reset() {
  form.reset();
  editing = null;
  add.hidden = false;
  update.hidden = cancel.hidden = true;
}
function render() {
  list.replaceChildren();
  for (const contact of contacts) {
    const item = document.createElement('li');
    item.className = 'contato';
    for (const value of [contact.name, contact.email, contact.phone]) {
      const line = document.createElement('p');
      line.textContent = value;
      item.append(line);
    }
    const edit = document.createElement('button');
    edit.className = 'edit';
    edit.textContent = 'Editar';
    edit.addEventListener('click', () => {
      editing = contact.id;
      nameInput.value = contact.name;
      emailInput.value = contact.email;
      phoneInput.value = contact.phone;
      add.hidden = true;
      update.hidden = cancel.hidden = false;
      nameInput.focus();
    });
    const remove = document.createElement('button');
    remove.className = 'delete';
    remove.textContent = 'Excluir';
    remove.addEventListener('click', () => {
      contacts = contacts.filter(entry => entry.id !== contact.id);
      if (editing === contact.id) reset();
      render();
      feedback.textContent = 'Contato excluído.';
    });
    item.append(edit, remove);
    list.append(item);
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  if (name.length < 2 || phone.replace(/\D/g, '').length < 8) {
    feedback.textContent = 'Informe um nome e telefone válidos.';
    return;
  }
  const entry = { id: editing ?? nextId++, name, email, phone };
  if (editing === null) contacts.push(entry);
  else contacts = contacts.map(contact => contact.id === editing ? entry : contact);
  feedback.textContent = editing === null ? 'Contato adicionado.' : 'Contato alterado.';
  reset();
  render();
});
cancel.addEventListener('click', reset);
render();
