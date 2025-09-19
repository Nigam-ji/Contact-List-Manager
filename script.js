const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const nameInput = document.getElementById('nameInput');
const contactInput = document.getElementById('contactInput');
const contactList = document.getElementById('contactList');

addBtn.addEventListener('click', () => {
  const nameText = nameInput.value.trim();
  const contactText = contactInput.value.trim();
  if (nameText !== '' && contactText !== '') {
    const li = document.createElement('li');

    
    const span = document.createElement('span');
    span.textContent = `${nameText}: ${contactText}`;
    span.classList.add('task-text');

    
    const completeBtn = document.createElement('button');
    completeBtn.textContent = '✓';
    completeBtn.className = 'complete-btn';
    completeBtn.onclick = function () {
      span.classList.toggle('completed');
    };

    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = function () {
      li.remove();
    };

    
    const btnGroup = document.createElement('div');
    btnGroup.className = 'btn-group';
    btnGroup.appendChild(completeBtn);
    btnGroup.appendChild(deleteBtn);

    
    li.appendChild(span);
    li.appendChild(btnGroup);


    contactList.appendChild(li);

    nameInput.value = '';
    contactInput.value = '';
  }
});

clearBtn.addEventListener('click', (Enter) => {
  contactList.innerHTML = '';
});

nameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});
contactInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});