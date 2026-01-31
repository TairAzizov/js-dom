const colors = document.querySelectorAll('.colors');
const items = document.querySelectorAll('.item');
const body = document.querySelector('body');
const itemColors = document.querySelectorAll('.colorsbody');

colors.forEach((color, index) => {
  color.addEventListener('click', () =>{
    body.style.backgroundColor = color.classList[1];

  })

});

itemColors.forEach((item, el) => {
  item.addEventListener('click', () =>{
    items.forEach((it) => {
      it.style.backgroundColor = item.classList[1];
    }
    );

});
});

