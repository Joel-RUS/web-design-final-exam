var photos = ["img/photo1.jpg", "img/photo2.jpg"];
var index = 0;
var busy = false;

var image = document.getElementById("photo");
var dots = document.querySelectorAll("#dots span");

photos.forEach(function (src) {
  new Image().src = src;
});

function changePhoto(newIndex, direction) {
  if (busy) return;
  busy = true;

  image.classList.add("out-" + direction);

  setTimeout(function () {
    index = newIndex;
    image.src = photos[index];
    image.classList.remove("out-" + direction);

    var from = direction === "left" ? "right" : "left";
    image.classList.add("in-" + from);
    void image.offsetWidth;
    image.classList.remove("in-" + from);

    dots.forEach(function (d, i) {
      d.classList.toggle("on", i === index);
    });
    setTimeout(function () {
      busy = false;
    }, 450);
  }, 400);
}

function nextPhoto() {
  changePhoto((index + 1) % photos.length, "left");
}
function previousPhoto() {
  changePhoto((index - 1 + photos.length) % photos.length, "right");
}

document.getElementById("btn-next").addEventListener("click", nextPhoto);
document.getElementById("btn-prev").addEventListener("click", previousPhoto);
image.addEventListener("click", nextPhoto); // cliquer sur la photo change aussi l'image
