const images = document.querySelectorAll('.gallery img');

const lightbox = document.getElementById('lightbox');

const lightboxImg = document.getElementById('lightbox-img');

const closeBtn = document.getElementById('close');

const nextBtn = document.getElementById('next');

const prevBtn = document.getElementById('prev');

let currentImage = 0;

function showImage(index){

  lightbox.style.display = 'flex';

  lightboxImg.src = images[index].src;

}

images.forEach((image,index) => {

  image.addEventListener('click', () => {

    currentImage = index;

    showImage(currentImage);

  });

});

nextBtn.addEventListener('click', () => {

  currentImage++;

  if(currentImage >= images.length){

    currentImage = 0;

  }

  showImage(currentImage);

});

prevBtn.addEventListener('click', () => {

  currentImage--;

  if(currentImage < 0){

    currentImage = images.length - 1;

  }

  showImage(currentImage);

});

closeBtn.addEventListener('click', () => {

  lightbox.style.display = 'none';

});

function filterSelection(category){

  const imgs = document.querySelectorAll('.gallery img');

  imgs.forEach(img => {

    if(category === 'all'){

      img.style.display = 'block';

    }

    else if(img.classList.contains(category)){

      img.style.display = 'block';

    }

    else{

      img.style.display = 'none';

    }

  });

}
document.addEventListener('keydown', (e) => {

  // Right Arrow
  if(e.key === 'ArrowRight'){

    currentImage++;

    if(currentImage >= images.length){

      currentImage = 0;

    }

    showImage(currentImage);

  }

  // Left Arrow
  if(e.key === 'ArrowLeft'){

    currentImage--;

    if(currentImage < 0){

      currentImage = images.length - 1;

    }

    showImage(currentImage);

  }

  // Escape Key Close
  if(e.key === 'Escape'){

    lightbox.style.display = 'none';

  }

});