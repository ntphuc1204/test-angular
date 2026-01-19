(function () {
  window.selectColor = function (el) {
    const card = el.closest('.product-card');
    if (!card) return;

    const colors = card.querySelectorAll('.product-card__color');
    colors.forEach(btn => btn.classList.remove('is-active'));

    el.classList.add('is-active');
    console.log('Selected color:', el.dataset.color);
  };

  window.selectSize = function (el) {
    const card = el.closest('.product-card');
    if (!card) return;

    const sizes = card.querySelectorAll('.product-card__size');
    sizes.forEach(btn => btn.classList.remove('is-active'));

    el.classList.add('is-active');
    console.log('Selected size:', el.dataset.size);
  };
})();
