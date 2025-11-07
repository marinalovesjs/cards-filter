const buttons = document.querySelectorAll('.filter-buttons button');
const cards = document.querySelectorAll('.card');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    // Убираем активный класс со всех кнопок
    buttons.forEach(btn => btn.classList.remove('active'));
    // Назначаем активной нажатую
    button.classList.add('active');

    const filterValue = button.dataset.filter;

    cards.forEach(card => {
      const cardCategory = card.dataset.category;

      if (filterValue === 'all' || cardCategory === filterValue) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});
