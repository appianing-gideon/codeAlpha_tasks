const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const tabs = document.querySelectorAll(".tabs button");

let currentIndex = 0;
let currentImages = [];

//  Fetch from Pexels API
async function fetchImages(category) {
    gallery.innerHTML = '<div class="loader">Fetching beautiful images...</div>';

    try {
        const res = await fetch(
            `https://api.pexels.com/v1/search?query=${category}&per_page=30`,
            {
                headers: {
                    Authorization:
                        "VLi1DmphU065hCSAeIwHn8Vm7m1r7ILX8Fc0IOMSiKAJZrAVcQTF9vRB",
                },
            },
        );
        const data = await res.json();
        currentImages = data.photos;
        displayImages();
    } catch (error) {
        gallery.innerHTML =
            '<div class="loader">Error loading images. Please check your internet connection .</div>';
    }
}

// 2. Render images to the grid
function displayImages() {
    gallery.innerHTML = "";
    currentImages.forEach((photo, index) => {
        const item = document.createElement("div");
        item.className = "gallery-item";
        item.innerHTML = `<img src="${photo.src.medium}" alt="${photo.alt}" loading="lazy">`;

        item.onclick = () => {
            currentIndex = index;
            openLightbox();
        };

        gallery.appendChild(item);
    });
}

// 3. Tab Navigation
tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        // UI update
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");

        // Logical update
        fetchImages(tab.dataset.category);
    });
});

// 4. Lightbox Functions
function openLightbox() {
    lightbox.style.display = "flex";
    updateLightboxImage();
}

function updateLightboxImage() {
    // Use 'large2x' or 'original' for the lightbox
    lightboxImg.src = currentImages[currentIndex].src.large2x;
}

document.querySelector(".next-btn").onclick = (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateLightboxImage();
};

document.querySelector(".prev-btn").onclick = (e) => {
    e.stopPropagation();
    currentIndex =
        (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateLightboxImage();
};

document.querySelector(".close-btn").onclick = () =>
    (lightbox.style.display = "none");

lightbox.onclick = (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
};

// Initial fetch
fetchImages("nature");
