const refs = {
  createForm: document.querySelector('.login-form'),
}
refs.createForm.addEventListener('submit', onForm);
function onForm(event) {
  const form = event.currentTarget;
  // форма має спец вл. елементс
const email = form.elements.email.value; 
const password = form.elements.password.value;
  event.preventDefault();
  if (email.trim() === '' || password.trim() === '') {
    alert('All form fields must be filled in');
  }
  else {
    const objData = {
      email,
      password,
    }  
    console.log(objData);
    form.reset();
  };
};