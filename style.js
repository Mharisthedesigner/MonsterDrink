
const navbar = document.querySelector(".navbar");
document.querySelector("#menu").onclick = () => {
  navbar.classList.toggle('active');
}

const closebtn = document.getElementById('close');
closebtn.addEventListener('click', () => {
  navbar.classList.remove('active');
});

function camera() {
  const canvas = document.querySelector('.hero canvas');
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    let data = `
    img/Sequence 01_000.jpg
    img/Sequence 01_001.jpg
    img/Sequence 01_002.jpg
    img/Sequence 01_003.jpg
    img/Sequence 01_004.jpg
    img/Sequence 01_005.jpg
    img/Sequence 01_006.jpg
    img/Sequence 01_007.jpg
    img/Sequence 01_008.jpg
    img/Sequence 01_009.jpg
    img/Sequence 01_010.jpg
    img/Sequence 01_011.jpg
    img/Sequence 01_012.jpg
    img/Sequence 01_013.jpg
    img/Sequence 01_014.jpg
    img/Sequence 01_015.jpg
    img/Sequence 01_016.jpg
    img/Sequence 01_017.jpg
    img/Sequence 01_018.jpg
    img/Sequence 01_019.jpg
    img/Sequence 01_020.jpg
    img/Sequence 01_021.jpg
    img/Sequence 01_022.jpg
    img/Sequence 01_023.jpg
    img/Sequence 01_024.jpg
    img/Sequence 01_025.jpg
    img/Sequence 01_026.jpg
    img/Sequence 01_027.jpg
    img/Sequence 01_028.jpg
    img/Sequence 01_029.jpg
    img/Sequence 01_030.jpg
    img/Sequence 01_031.jpg
    img/Sequence 01_032.jpg
    img/Sequence 01_033.jpg
    img/Sequence 01_034.jpg
    img/Sequence 01_035.jpg
    img/Sequence 01_036.jpg
    img/Sequence 01_037.jpg
    img/Sequence 01_038.jpg
    img/Sequence 01_039.jpg    
    `;
    return data.trim().split("\n")[index];
  }

  const frameCount = 39;
  const images = [];
  const imageseq = { frame: 0 };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height, centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  }

  function render() {
    scaleImage(images[imageseq.frame], context);
  }

  images[0].onload = render;

  gsap.to(imageseq, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
      scrub: 5, // Increased value to slow down the scroll animation
      trigger: ".hero",
      start: "top 0%",
      end: "bottom 0%"
    },
    onUpdate: render
  });

  gsap.to(".hero canvas", {
    scrollTrigger: {
      scrub: 5, // Increased value to slow down the scroll animation
      trigger: ".hero",
      start: "bottom 0%",
      ease: "none"
    }
  });

  ScrollTrigger.create({
    trigger: ".hero",
    pin: true,
    start: "top 0%"
  });
}

camera();



gsap.registerPlugin(ScrollTrigger);

// ✅ Animate headings
gsap.fromTo(".aboutheading .container h1",
  { opacity: 0, y: 50 },
  {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".aboutheading",
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  }
);

// ✅ Animate button
gsap.fromTo(".aboutheading .container button",
  { y: 100, scale: 0.6, rotation: -25, opacity: 0, transformOrigin: "center" },
  {
    y: 0,
    scale: 1,
    rotation: 0,
    opacity: 1,
    duration: 1.2,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: ".aboutheading",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  }
);

// ❗ If you need bottle animation function
if (typeof createBottleAnimations === "function") {
  createBottleAnimations();
}






function createBottleAnimations() {
  let mm = gsap.matchMedia();


  mm.add("(max-width: 2600px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "295%", // move bottle downward
      left: "105%",
      scale: 0.9, // 80% size
    });
  });

  mm.add("(max-width: 1950px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "310%", // move bottle downward
      left: "110%",
      scale: 0.9, // 80% size
    });
  });

  mm.add("(max-width: 1450px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "330%", // move bottle downward
      left: "102%",
      scale: 0.9, // 80% size
    });
  });


  mm.add("(max-width: 1366px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "350%", // move bottle downward
      left: "100%",
      scale: 0.9, // 80% size
    });
  });


  mm.add("(max-width: 1280px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "410%", // move bottle downward
      left: "110%",
    });
  });

  mm.add("(max-width: 1080px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "430%", // move bottle downward
      left: "100%",
    });
  });

  mm.add("(max-width: 1000px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "250%", // move bottle downward
      left: "100%",
    });
  });


  mm.add("(max-width: 950px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "60% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "300%", // move bottle downward
      left: "115%",
    });
  });


  mm.add("(max-width: 855px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "50% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "300%", // move bottle downward
      left: "105%",
    });
  });

  mm.add("(max-width: 820px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "00% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "600%", // move bottle downward
      left: "50%",
    });
  });


  mm.add("(max-width: 770px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "230% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "650%", // move bottle downward
      left: "50%",
    });
  });


  mm.add("(max-width: 540px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "250% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "770%", // move bottle downward
      left: "50%",
    });
  });

  mm.add("(max-width: 450px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "300% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "690%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });


  mm.add("(max-width: 430px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "300% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "710%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });

  mm.add("(max-width: 415px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "250% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "730%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });

  mm.add("(max-width: 400px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "300% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "730%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });


  mm.add("(max-width: 380px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "235% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "730%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });


  mm.add("(max-width: 360px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "300% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "780%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });

  mm.add("(max-width: 345px)", () => {
    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "0% 50%",
        end: "300% 50%", // 👈 this makes the animation continue longer (further down)
        scrub: 0.5,
      }
    });

    tl.to("#b1", {
      top: "800%", // move bottle downward
      left: "50%",
      scale: 0.9, // 80% size
    });
  });

}

const slider = document.querySelector('.video-slider');
const dotsContainer = document.querySelector('.slider-dots');
const cards = document.querySelectorAll('.video-card');
const videos = document.querySelectorAll('.video-card video');

let index = 0;
let visibleCards = getVisibleCards();

// Create pagination dots dynamically
function createDots() {
  dotsContainer.innerHTML = "";
  const totalSlides = Math.ceil(cards.length / visibleCards);
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}
createDots();

const dots = () => document.querySelectorAll('.slider-dots span');

// Determine how many cards per view based on screen
function getVisibleCards() {
  if (window.innerWidth <= 480) return 1;
  if (window.innerWidth <= 768) return 2;
  if (window.innerWidth <= 1024) return 3;
  return 4;
}

// Slide to index
function goToSlide(i) {
  index = i;
  const offset = -(i * (100 / visibleCards));
  slider.style.transform = `translateX(${offset}%)`;

  dots().forEach(dot => dot.classList.remove('active'));
  dots()[i].classList.add('active');
}

// Reset on resize
window.addEventListener('resize', () => {
  visibleCards = getVisibleCards();
  createDots();
  goToSlide(0);
});

// Play/pause videos
videos.forEach(video => {
  const card = video.closest('.video-card');

  video.addEventListener('click', () => {
    videos.forEach(v => {
      if (v !== video) {
        v.pause();
        v.closest('.video-card').classList.remove('playing');
      }
    });

    if (video.paused) {
      video.play();
      card.classList.add('playing');
    } else {
      video.pause();
      card.classList.remove('playing');
    }
  });
});




document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const mainContent = document.getElementById("mainContent");
  const logoFg = document.querySelector(".logo-fg");

  // Step 1: Wait a moment (background logo visible)
  gsap.delayedCall(1, () => {
    // Step 2: Foreground logo slides in smoothly
    gsap.to(logoFg, {
      y: "0%",
      opacity: 1,
      duration: 1.2,
      ease: "power2.out",
      onComplete: () => {
        // Step 3: Slide out loader after short delay
        setTimeout(() => {
          loader.classList.add("slide-out");
          setTimeout(() => {
            loader.style.display = "none";
            mainContent.style.display = "block";
          }, 1500);
        }, 800);
      }
    });
  });
});



// Detect when the "Work" section is in the viewport
window.addEventListener('scroll', function () {
  const workSection = document.getElementById('footer');
  const icon = document.querySelector('.uppericon');

  const sectionPosition = workSection.getBoundingClientRect();

  // Check if the Work section is in view
  if (sectionPosition.top <= window.innerHeight && sectionPosition.bottom >= 0) {
    icon.style.display = 'block';  // Show the icon
  } else {
    icon.style.display = 'none';   // Hide the icon when out of view
  }
});