window.onload = function() {
    // Chama o carregamento do cabeçalho
    loadHeader();

    // Configura o formulário
    const form = document.querySelector('.form-contato');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
        });
    }
};