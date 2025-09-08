document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelector('.stages-slider');
  const slideCount = document.querySelectorAll('.stages-slider__slide');
  const prevButton = document.querySelector('.stages__prev');
  const nextButton = document.querySelector('.stages__next');
  const pagination = document.querySelector('.stages__pagination');
  const blocks = document.querySelectorAll('.description-text');
  const planer = document.querySelector('.stages__photo');

  function numTextBefore () {
    blocks.forEach((block, index) => {
      block.style.setProperty('--before-content', `"${index + 1}"`);
    })
  }

  numTextBefore();

  let currentIndex = 0;

  prevButton.setAttribute('disabled', true);
  prevButton.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextButton.addEventListener('click', () => goToSlide(currentIndex + 1));
  window.addEventListener('resize', () => {
    slides.style.transform = `translateX(0%)`;
    goToSlide(0);
  })

  for (let [index, elem] of slideCount.entries()) {
    const point = document.createElement('span');
    point.classList.add('stages__point');
    point.addEventListener('click', () => {
      goToSlide(index);
    })
    pagination.append(point);
  }

  function goToSlide (index) {
    let point = document.querySelectorAll('.stages__point')
    point.forEach(item => {
      item.classList.remove('stages__point--active');
    })

    point[index].classList.add('stages__point--active');
    switch (index) {
      case 0:
        prevButton.setAttribute('disabled', true);
        nextButton.removeAttribute('disabled');
        break;

      case slideCount.length - 1:
        prevButton.removeAttribute('disabled');
        nextButton.setAttribute('disabled', true);
        break;

      default:
        prevButton.removeAttribute('disabled');
        nextButton.removeAttribute('disabled');
        break;
    };

    currentIndex = index;
    slides.style.transform = `translateX(${-index * 100}%)`;
    planer.style.transform = `translateX(${-index * 200}%)`;
  }

  goToSlide(currentIndex);
})
