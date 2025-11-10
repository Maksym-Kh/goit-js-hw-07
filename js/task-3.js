const refs = {
    inputPlate: document.querySelector('#name-input'),
    outputPlate: document.querySelector('#name-output'),
}
refs.inputPlate.addEventListener('input', (event) => {
    if (event.currentTarget.value.trim() === '') {
        refs.outputPlate.textContent = "Anonymous";
    }
    else {
        refs.outputPlate.textContent = event.currentTarget.value.trim();
    }
});