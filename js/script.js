
// Get the modal
var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
const btnMudarCor = document.getElementById('btnMudarCor');
btnMudarCor.addEventListener('click', function() {
    // Gera uma cor hexadecimal aleatória
    const corAleatoria = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = corAleatoria;
});
