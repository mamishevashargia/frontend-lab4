// Варіант 75: (75 % 10) + 1 = 6.
// Нумерація змістових елементів, включаючи контейнер списку ul.
const first = document.getElementById('element6');
const second = document.querySelector('.element7');

function changeColor(element, initial, next) {
  if (element.classList.contains(initial)) {
    element.classList.replace(initial, next);
  } else if (element.classList.contains(next)) {
    element.classList.replace(next, initial);
  } else {
    element.classList.add(initial);
  }
}
first.addEventListener('click', () => changeColor(first, 'blue', 'green'));
second.addEventListener('click', () => changeColor(second, 'green', 'blue'));

const images = document.getElementById('images');
const original = images.firstElementChild.cloneNode(true);
const lastImage = () => images.querySelector('a:last-child img');

document.getElementById('add').addEventListener('click', () => {
  images.append(original.cloneNode(true));
});
document.getElementById('increase').addEventListener('click', () => {
  const image = lastImage();
  if (image) image.width = image.width + 100;
});
document.getElementById('decrease').addEventListener('click', () => {
  const image = lastImage();
  if (image) image.width = Math.max(100, image.width - 100);
});
document.getElementById('remove').addEventListener('click', () => {
  images.lastElementChild?.remove();
});
