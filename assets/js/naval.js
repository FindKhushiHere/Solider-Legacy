let snowflakesCount = 200; // Snowflake count, can be overwritten by attrs
let baseCss = ``;

// set global attributes
if (typeof SNOWFLAKES_COUNT !== 'undefined') {
  snowflakesCount = SNOWFLAKES_COUNT;
}
if (typeof BASE_CSS !== 'undefined') {
  baseCss = BASE_CSS;
}

let bodyHeightPx = null;
let pageHeightVh = null;

function setHeightVariables() {
  bodyHeightPx = document.body.offsetHeight;
  pageHeightVh = (100 * bodyHeightPx / window.innerHeight);
}

// get params set in snow div
function getSnowAttributes() {
  const snowWrapper = document.getElementById('snow');
  if (snowWrapper) {
    snowflakesCount = Number(
      snowWrapper.attributes?.count?.value || snowflakesCount
    );
  }
}

// This function allows you to turn on and off the snow
function showSnow(value) {
  const snowWrapper = document.getElementById('snow');
  if (snowWrapper) {
    snowWrapper.style.display = value ? "block" : "none";
  }
}

// Creating snowflakes
function spawnSnow(snowDensity = 200) {
  snowDensity -= 1;

  for (let i = 0; i < snowDensity; i++) {
    let randomX = Math.random() * 200 - 50; // vw (generating values between -50 and 150)
    let snowflake = document.createElement('div');
    snowflake.className = "snowflake";

    document.getElementById('snow').appendChild(snowflake);
  }
}

// Append style for each snowflake to the head
function addCss(rule) {
  let css = document.createElement('style');
  css.appendChild(document.createTextNode(rule)); // Support for the rest
  document.getElementsByTagName("head")[0].appendChild(css);
}

// Math functions for randomness
function randomInt(value = 100) {
  return Math.floor(Math.random() * value) + 1;
}

function randomIntRange(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomArbitrary(min, max) {
  return Math.random() * (max - min) + min;
}

// Create style for snowflake animation
function spawnSnowCSS(snowDensity = 200) {
  let snowflakeName = "snowflake";
  let rule = baseCss;

  for (let i = 1; i < snowDensity; i++) {
    let randomX = Math.random() * 100; // vw
    let randomOffset = Math.random() * 10 // vw;
    let randomXEnd = randomX + randomOffset;
    let randomXEndYoyo = randomX + (randomOffset / 2);
    let randomYoyoTime = getRandomArbitrary(0.3, 0.8);
    let randomYoyoY = randomYoyoTime * pageHeightVh; // vh
    let randomScale = Math.random();
    let fallDuration = randomIntRange(10, pageHeightVh / 10 * 3); // s
    let fallDelay = randomInt(pageHeightVh / 10 * 3) * -1; // s
    let opacity = Math.random();

    // Snowflake rotation for a more realistic drifting effect
    let randomRotation = randomIntRange(-30, 30); // Degrees, to rotate snowflakes

    rule += `
      .${snowflakeName}:nth-child(${i}) {
        opacity: ${opacity};
        transform: translate(${randomX}vw, -10px) scale(${randomScale}) rotate(${randomRotation}deg);
        animation: fall-${i} ${fallDuration}s ${fallDelay}s linear infinite;
      }
      @keyframes fall-${i} {
        0% {
          transform: translate(${randomX}vw, -10px) scale(${randomScale}) rotate(${randomRotation}deg);
        }
        ${randomYoyoTime * 100}% {
          transform: translate(${randomXEnd}vw, ${randomYoyoY}vh) scale(${randomScale}) rotate(${randomRotation}deg);
        }
        to {
          transform: translate(${randomXEndYoyo}vw, ${pageHeightVh}vh) scale(${randomScale}) rotate(${randomRotation}deg);
        }
      }
    `;
  }
  addCss(rule);
}

// Load the rules and execute after the DOM loads
createSnow = function () {
  setHeightVariables();
  getSnowAttributes();
  spawnSnowCSS(snowflakesCount);
  spawnSnow(snowflakesCount);
};
document.addEventListener('DOMContentLoaded', function() {
  const fadeElements = document.querySelectorAll('.fade-in'); // Select all elements with .fade-in class

  const observerOptions = {
    root: null, // Null means it will be relative to the viewport
    threshold: 0.5, // Element is considered in view when 50% of it is visible
  };

  // Function to add the 'visible' class when the element is in the viewport
  const fadeInObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // Add the visible class to trigger the fade-in effect
        observer.unobserve(entry.target); // Stop observing once it's visible
      }
    });
  }, observerOptions);

  // Observe each fade-in element
  fadeElements.forEach(element => {
    fadeInObserver.observe(element);
  });
});
ScrollReveal().reveal('.fade-in', {
  delay: 300, // Delay between animations
  distance: '50px', // Move element a bit on scroll
  opacity: 0, // Start from invisible
  duration: 1000, // Duration of the fade-in
  easing: 'ease-out', // Smooth easing
  reset: false // Don't repeat animation when scrolling back
});
document.addEventListener('DOMContentLoaded', function () {
  // Select all containers you want to apply the fade-in effect to
  const fadeElements = document.querySelectorAll('.container');

  // Create an IntersectionObserver instance
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // Add 'visible' class when the element is in view
        observer.unobserve(entry.target); // Stop observing the element after it's visible
      }
    });
  }, {
    root: null, // Observe relative to the viewport
    threshold: 0.5, // Element is considered in view when 50% of it is visible
  });

  // Start observing each container
  fadeElements.forEach(element => {
    observer.observe(element);
  });
});

// export createSnow function if using node or CommonJS environment
if (typeof module !== 'undefined') {
  module.exports = {
    createSnow,
    showSnow,
  };
} else {
  window.onload = createSnow;
}

// Initialize ScrollReveal
ScrollReveal().reveal('.container', { 
  delay: 500 
});

// Initialize ScrollReveal for left element
ScrollReveal().reveal('.left', {
  distance: '250px',
  origin: 'left',
  delay: 500
});

// Initialize ScrollReveal for right element
ScrollReveal().reveal('.right', {
  distance: '250px',
  origin: 'right',
  delay: 500
});
