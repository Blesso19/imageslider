const slides = document.getElementById('slides');
const images = document.querySelectorAll('.slides img');

const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const dotsContainer = document.getElementById('dots');

let index = 0;

// Create Dots
images.forEach((_, i) => {

  const dot = document.createElement('div');

  dot.classList.add('dot');

  if(i === 0){
    dot.classList.add('active');
  }

  dot.addEventListener('click', () => {
    index = i;
    updateSlider();
  });

  dotsContainer.appendChild(dot);

});

const dots = document.querySelectorAll('.dot');

function updateSlider(){

  slides.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove('active'));

  dots[index].classList.add('active');
}

// Next Button
nextBtn.addEventListener('click', () => {

  index++;

  if(index >= images.length){
    index = 0;
  }

  updateSlider();

});

// Prev Button
prevBtn.addEventListener('click', () => {

  index--;

  if(index < 0){
    index = images.length - 1;
  }

  updateSlider();

});

// Auto Slide
setInterval(() => {

  index++;

  if(index >= images.length){
    index = 0;
  }

  updateSlider();

}, 3000);