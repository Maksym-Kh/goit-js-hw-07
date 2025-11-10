function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const refs = {
  body: document.body,
  colorName: document.querySelector('.color'),
  colorChange: document.querySelector('.change-color'),
}
refs.colorChange.addEventListener('click', onChangeColor);
function onChangeColor(){
  const randomColor = getRandomHexColor();
  refs.body.style.backgroundColor = randomColor;
  refs.colorName.textContent = randomColor;
};