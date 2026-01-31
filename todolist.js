// tout d'abord, on fait la mise à jour des compteurs

function updateStats() {

  //on compte les elements réels

  // puis, on recupere tous les elements li presents dans la liste
  
  // apres, on recupere aussi ceux qui ont la classe "completed"

  const total = document.querySelectorAll('#todo-list li').length;
  const completed = document.querySelectorAll('#todo-list li.completed').length;

  // on met a jour l'affichage
  document.getElementById('total-count').innerText = total;
  document.getElementById('remaining-count').innerText = total-completed;
}

// ensuite, on ajoute une tache

function addTodo() {

  // on récupère la valeur

  const input = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');  
  const todoText = input.value.trim();
 
  // on vérifie si la valeur n'est pas vide

  if (todoText === "") {
    alert("Error message !");
    return; // on arrete la fonction
  }
  
  // apres, on crée une nouvelle tâche

  //on la creeant, on utilise la propriété innerHTML pour pourvoir modifier le contenu HTML 

  //ensuite, on utilise, li.innerHTML = ``  pour permet de mettre du contenu HTML à l'intérieur de l'element de notre liste

  // pour nous faciliter la tache, on utilise des backticks qui facilitent l'écriture multi-lignes 

  const li = document.createElement('li');
  li.innerHTML =`
    <div style="display: flex; align-items: center; cursor: pointer;" onclick="this.parentElement.classList.toogle('completed'); updateStats()">
      <input type="checkbox">
      <span class="task-text">${todoText}</span>
    </div>
    <button class="delete-btn" onclick="this.parentElement.remove(); updateStats()">supprimer</button>
  `;

  // apres avoir fait cela, on ajoute un bouton supprimer qui nous permettra de supprimer une tâche 

  // on cree l'element bouton

  const deleteButton = document.createElement('button');

  deleteButton.textContent = "supprimer";
  deleteButton.classList.add("button");

  deleteButton.classList.add("delete");

  deleteButton.onclick= function() {
    todoList.removeChild(li);
  }; 

  todoList.appendChild(li);

  // enfin, on réinitialise

  input.value= "";
  updateStats();
}

//.document, représente tout le document HTML , 
// c'est à partir de cet objet qu’on peut accéder à tous les elements de la page

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('#todo-list li').forEach(li => {
      const isDone = li.classList.contains('completed');

      if (filter === 'all') {
        li.style.display = 'flex';
      } else if (filter === 'active') {
        li.style.display = isDone ? 'none' : 'flex';
      }else if (filter === 'completed')  {
        li.style.display = isDone ? 'flex' : 'none';
      }       
    });
  });
});