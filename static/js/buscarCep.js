// Função para buscar o endereço com base no CEP
document.getElementById('buscarCep').addEventListener('click', function () {
    var cep = document.getElementById('cep').value;
    if (cep) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('endereco').value = data.logradouro;
                    document.getElementById('bairro').value = data.bairro;
                    document.getElementById('cidade').value = data.localidade;
                } else {
                    alert('CEP não encontrado!');
                }
            })
            .catch(error => {
                alert('Erro ao buscar o CEP!');
            });
    } else {
        alert('Por favor, insira um CEP.');
    }
});

// Função buscarEndereco para compatibilidade com o painel.html
function buscarEndereco() {
    // Determinar qual campo CEP está sendo usado baseado em qual botão foi clicado
    var cepField;
    
    // Verificar se o botão clicado está no formulário de edição
    if (document.activeElement && document.activeElement.closest('#edit-ticket-form')) {
        cepField = document.getElementById('edit-cep');
        var prefix = 'edit-';
    } else {
        // Caso contrário, assumimos que é o formulário principal
        cepField = document.getElementById('cep');
        var prefix = '';
    }
    
    // Se não encontrarmos o campo, exibimos uma mensagem e saímos da função
    if (!cepField) {
        alert("Elemento de CEP não encontrado!");
        return;
    }
    
    var cep = cepField.value.replace(/\D/g, '');
    
    if (cep !== "") {
        // Expressão regular para validar o CEP
        var validacep = /^[0-9]{8}$/;

        if (validacep.test(cep)) {
            // Mostrar a mensagem de "Aguarde..."
            var loadingElement = document.getElementById('loading-ticket');
            if (loadingElement) {
                loadingElement.style.display = 'flex';
            }

            // Fetch para a API do ViaCEP
            fetch(`https://viacep.com.br/ws/${cep}/json/`)
                .then(response => response.json())
                .then(data => {
                    if (!("erro" in data)) {
                        // Atualiza os campos com os valores retornados pela API
                        var ruaElement = document.getElementById(prefix + 'rua');
                        var bairroElement = document.getElementById(prefix + 'bairro');
                        var cidadeElement = document.getElementById(prefix + 'cidade');
                        
                        if (ruaElement) ruaElement.value = data.logradouro || '';
                        if (bairroElement) bairroElement.value = data.bairro || '';
                        if (cidadeElement) cidadeElement.value = data.localidade || '';
                    } else {
                        alert("CEP não encontrado.");
                    }
                    // Esconde a mensagem de "Aguarde..."
                    if (loadingElement) {
                        loadingElement.style.display = 'none';
                    }
                })
                .catch(error => {
                    console.error("Erro ao buscar o endereço:", error);
                    alert("Erro ao buscar o endereço.");
                    // Esconde a mensagem de "Aguarde..."
                    if (loadingElement) {
                        loadingElement.style.display = 'none';
                    }
                });
        } else {
            alert("Formato de CEP inválido.");
        }
    } else {
        alert("Por favor, preencha o campo CEP.");
    }
}

// Função para buscar o endereço na edição de ticket
function buscarEnderecoEdicao() {
    var cep = document.getElementById('edit-cep').value.replace(/\D/g, '');

    if (cep !== "") {
        // Expressão regular para validar o CEP
        var validacep = /^[0-9]{8}$/;

        if (validacep.test(cep)) {
            // Mostrar a mensagem de "Aguarde..."
            document.getElementById('loading-ticket').style.display = 'flex';

            // Fetch para a API do ViaCEP
            fetch(`https://viacep.com.br/ws/${cep}/json/`)
                .then(response => response.json())
                .then(data => {
                    if (!("erro" in data)) {
                        // Atualiza os campos com os valores retornados pela API
                        document.getElementById('edit-rua').value = data.logradouro || '';
                        document.getElementById('edit-bairro').value = data.bairro || '';
                        document.getElementById('edit-cidade').value = data.localidade || '';
                    } else {
                        alert("CEP não encontrado.");
                    }
                    // Esconde a mensagem de "Aguarde..."
                    document.getElementById('loading-ticket').style.display = 'none';
                })
                .catch(error => {
                    console.error("Erro ao buscar o endereço:", error);
                    alert("Erro ao buscar o endereço.");
                    // Esconde a mensagem de "Aguarde..."
                    document.getElementById('loading-ticket').style.display = 'none';
                });
        } else {
            alert("Formato de CEP inválido.");
        }
    } else {
        alert("Por favor, preencha o campo CEP.");
    }
}
