// ===================================
// WEBSITE TPQ ZUHAIR AL-WAFA
// Main Javascript
// ===================================

// Animate On Scroll (AOS)
AOS.init({
    duration: 900,
    once: true,
    offset: 100
});

/* ===================================
   GALLERY LIGHTBOX
=================================== */

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;


/* ===================================
   OPEN LIGHTBOX
=================================== */

galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {

        currentIndex = index;

        showImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* ===================================
   SHOW IMAGE
=================================== */

function showImage() {

    const image = galleryImages[currentIndex];

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

}

/* ===================================
   NEXT IMAGE
=================================== */

if (lightboxNext) {

    lightboxNext.addEventListener("click", () => {

        currentIndex++;

        if (currentIndex >= galleryImages.length) {
            currentIndex = 0;
        }

        showImage();

    });

}


/* ===================================
   PREVIOUS IMAGE
=================================== */

if (lightboxPrev) {

    lightboxPrev.addEventListener("click", () => {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = galleryImages.length - 1;
        }

        showImage();

    });

}


/* ===================================
   CLOSE LIGHTBOX
=================================== */

if (lightboxClose) {

    lightboxClose.addEventListener("click", () => {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    });

}


/* ===================================
   CLOSE KLIK AREA LUAR
=================================== */

if (lightbox) {

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {

            lightbox.classList.remove("active");

            document.body.style.overflow = "";

        }

    });

}


/* ===================================
   MENU MOBILE
=================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");


if (menuToggle && navMenu) {

   menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    console.log("MENU DIKLIK");
    console.log(navMenu.className);

});

}