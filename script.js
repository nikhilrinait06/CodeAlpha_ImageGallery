const imgs = document.querySelectorAll(".gallery img");
const box = document.querySelector(".lightbox");
const bigImg = document.querySelector(".lightbox-img");

let i = 0;

imgs.forEach((img, index) => {
    img.onclick = () => {
        box.style.display = "flex";
        bigImg.src = img.src;
        i = index;
    };
});

document.querySelector(".close").onclick = () =>
    box.style.display = "none";

document.querySelector(".next").onclick = () => {
    i = (i + 1) % imgs.length;
    bigImg.src = imgs[i].src;
};

document.querySelector(".prev").onclick = () => {
    i = (i - 1 + imgs.length) % imgs.length;
    bigImg.src = imgs[i].src;
};

function filterImages(category) {
    document.querySelectorAll(".image").forEach(img => {
        img.style.display =
            category === "all" || img.classList.contains(category)
            ? "block"
            : "none";
    });
}