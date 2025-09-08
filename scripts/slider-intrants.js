document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider__list-slides');
  let card = document.querySelectorAll('.slider__slide');
  const prevButton = document.querySelector('.slider__button--prev');
  const nextButton = document.querySelector('.slider__button--next');
  const activeSlides = document.querySelector('.slider__num-active');
  const allSlides = document.querySelector('.slider__num-all');

  let startCards = [];
  let visibleCount;
  let countWidth;
  let transition = true;

  window.addEventListener('resize', countSlide)

  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 4000);
  }

  for (element of card) {
    startCards.push(element);
  }

  function countSlide() {
    let sliderRect = slider.getBoundingClientRect();
    let offset = sliderRect.width/2;
    visibleCount = 0;
    countWidth = 0;
    for (item of startCards) {
      slider.append(item);
    }

    card.forEach((card) => {
      const cardRect = card.getBoundingClientRect();
      if (
        cardRect.right > sliderRect.left &&
        cardRect.left < sliderRect.right
      ) {
        visibleCount++;
        countWidth++;
      }
    });
    
    currentSlide();
  }

  function currentSlide () {
    activeSlides.innerHTML = '';
    activeSlides.innerHTML = `${visibleCount}`;

    allSlides.innerHTML = '';
    allSlides.innerHTML =  `/ ${card.length}`;
   
  }

  async function nextSlide() {
    let firstSlide = slider.firstElementChild;
    if (visibleCount == card.length) {
      visibleCount = 0;
    }
    visibleCount = ++visibleCount;
    currentSlide();

    slider.style.transition = "transform 0.3s ease";
    slider.style.transform = `translateX(-${100 /countWidth}%)`;

    await setTimeout(() => {
      slider.style.transition = "";
      slider.append(firstSlide);
      slider.style.transform = "";
      transition = true;
    }, 300);
  }

  async function prevSlide() {
    let lastSlide = slider.lastElementChild;

    if (visibleCount == 1) {
      visibleCount = card.length + 1;
    }
    visibleCount = --visibleCount;
    currentSlide();

    slider.prepend(lastSlide);
    slider.style.transform = `translateX(-${100 / countWidth}%)`;

    await setTimeout(() => {
      slider.style.transition = "transform 0.3s ease";
      slider.style.transform = "";
    }, 50);
    setTimeout(() => {
      transition = true;
    }, 300);
    slider.style.transition = "";
  }

  nextButton.addEventListener("click", function () {
    if (transition === true) {
      transition = false;
      nextSlide();
    } else {
      return false;
    }
  });

  prevButton.addEventListener("click", function () {
    if (transition === true) {
      transition = false;
      prevSlide();
    } else {
      return false;
    }
  });
  
  let startX = 0;
  let diffX = 0;

slider.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
}, { passive: true });

slider.addEventListener('touchmove', function(e) {
    const currentX = e.touches[0].clientX;
    diffX = startX - currentX;
}, { passive: true });

slider.addEventListener('touchend', function(e) {
    if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
    startX = 0;
    diffX = 0;
});

function stopAutoPlay() {
  clearInterval(autoPlayInterval);
}

slider.addEventListener('mouseenter', stopAutoPlay);
slider.addEventListener('mouseleave', startAutoPlay);

prevButton.addEventListener('mouseenter', stopAutoPlay);
prevButton.addEventListener('mouseleave', startAutoPlay);

nextButton.addEventListener('mouseenter', stopAutoPlay);
nextButton.addEventListener('mouseleave', startAutoPlay); 

startAutoPlay(); 
countSlide();
});
