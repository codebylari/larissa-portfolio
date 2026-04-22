const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {

  document.body.classList.toggle('light-mode');

});

/* salvar tema */

if(localStorage.getItem('theme') === 'light'){

  document.body.classList.add('light-mode');

}

themeToggle.addEventListener('click', () => {

  if(document.body.classList.contains('light-mode')){

    localStorage.setItem('theme', 'light');

  }else{

    localStorage.setItem('theme', 'dark');

  }

});