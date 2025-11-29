let galleryImages = document.querySelectorAll(".gallery-img");
let body = document.querySelector("body");
let currentIndex = 0;

if (galleryImages) {
    galleryImages.forEach(function(image, index) {
        image.onclick = function() {
            currentIndex = index;
            openImage();
        };
    });
}

function openImage() {
    let getElementCss = window.getComputedStyle(galleryImages[currentIndex]);
    let getFullImgUrl = getElementCss.getPropertyValue("background-image");
    let getImgUrlPos = getFullImgUrl.slice(5, -2);

    let container = document.createElement("div");
    container.setAttribute("class", "img-window");
    body.appendChild(container);

    container.onclick = function(e) {
        if (e.target === container) {
            body.removeChild(container);
        }
    };

    let newImg = document.createElement("img");
    newImg.setAttribute("src", getImgUrlPos);
    newImg.setAttribute("id", "current-img");
    container.appendChild(newImg);

    let caption = document.createElement("p");
    caption.setAttribute("class", "img-caption");
    caption.innerText = "A.K Gallery";
    container.appendChild(caption);

    let leftBtn = document.createElement("a");
    leftBtn.innerHTML = "&#10094;";
    leftBtn.setAttribute("class", "img-btn left-btn");
    container.appendChild(leftBtn);

    let rightBtn = document.createElement("a");
    rightBtn.innerHTML = "&#10095;";
    rightBtn.setAttribute("class", "img-btn right-btn");
    container.appendChild(rightBtn);

    leftBtn.onclick = function(e) {
        e.stopPropagation();
        body.removeChild(container);
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = galleryImages.length - 1;
        }
        openImage();
    };

    rightBtn.onclick = function(e) {
        e.stopPropagation();
        body.removeChild(container);
        currentIndex++;
        if (currentIndex >= galleryImages.length) {
            currentIndex = 0;
        }
        openImage();
    };
}

// ===== CATEGORY FILTER SYSTEM =====

let filterButtons = document.querySelectorAll(".filter-buttons button");
let galleryItems = document.querySelectorAll(".gallery-img");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Active button effect
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        let filterValue = button.getAttribute("data-filter");

        galleryItems.forEach(item => {
            if (filterValue === "all") {
                item.style.display = "block";
            } 
            else if (item.classList.contains(filterValue)) {
                item.style.display = "block";
            } 
            else {
                item.style.display = "none";
            }
        });

    });
});
