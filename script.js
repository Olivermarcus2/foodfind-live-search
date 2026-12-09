const buttons = document.querySelectorAll('.filters button');
const cards = document.querySelectorAll('.menu .card');

buttons.forEach(button => {
button.addEventListener('click', () => {
// 1. Update active button
buttons.forEach(btn => btn.classList.remove('active'));
button.classList.add('active')});
});
