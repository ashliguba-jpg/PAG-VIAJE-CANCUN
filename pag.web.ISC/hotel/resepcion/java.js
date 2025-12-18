document.getElementById('form-reservacion').addEventListener('submit', function(event) {
    event.preventDefault();
    var inputs = document.querySelectorAll('input[type="text"], input[type="tel"]');
    inputs.forEach(function(input) {
        if (input.value === '') {
            input.style.borderColor = 'red';
            input.style.boxShadow = '0 0 5px rgba(255, 0, 0, 0.5)';
        } else {
            input.style.borderColor = '';
            input.style.boxShadow = '';
        }
    });
});
