/**
 * Script consolidado que contém várias funções úteis para otimizar o desempenho
 * Combina funcionalidades para reduzir o número de arquivos carregados
 */

// Constantes e variáveis globais
const DEBUG_MODE = false;
let formState = {
    isSubmitting: false,
    lastSaveTime: null,
    hasUnsavedChanges: false
};

// Função para log condicional (reduzir logs no console)
function conditionalLog(message, data = null) {
    if (DEBUG_MODE) {
        if (data) {
            console.log(message, data);
        } else {
            console.log(message);
        }
    }
}

// Função para calcular idade
function calcularIdade(dataNascimento) {
    if (!dataNascimento) return "";
    
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mesAtual = hoje.getMonth();
    const mesNascimento = nascimento.getMonth();
    
    if (mesNascimento > mesAtual || 
        (mesNascimento === mesAtual && nascimento.getDate() > hoje.getDate())) {
        idade--;
    }
    
    return idade;
}

// Função para limitar a frequência de execução de funções (debounce)
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// Função para inicializar máscaras em campos do formulário
function inicializarMascaras() {
    if (typeof $.fn.mask !== 'function') {
        conditionalLog('jQuery Mask não encontrado');
        return;
    }
    
    $('#cpf').mask('000.000.000-00');
    $('#telefone').mask('(00) 00000-0000');
    $('#cep').mask('00000-000');
}

// Função para buscar CEP
function buscarCEP() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    
    if (cep.length !== 8) {
        return;
    }
    
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById('endereco').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                
                // Foca no campo de número após preencher o endereço
                document.getElementById('numero').focus();
            }
        })
        .catch(error => conditionalLog('Erro ao buscar CEP:', error));
}

// Inicialização quando o documento estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    conditionalLog('Script consolidado inicializado');
    
    // Inicializar máscaras
    inicializarMascaras();
    
    // Configurar cálculo de idade automático
    const dataNascInput = document.getElementById('data_nasc');
    const idadeInput = document.getElementById('idade');
    
    if (dataNascInput && idadeInput) {
        dataNascInput.addEventListener('change', function() {
            idadeInput.value = calcularIdade(this.value);
        });
        
        // Calcular idade inicial se a data já estiver preenchida
        if (dataNascInput.value) {
            idadeInput.value = calcularIdade(dataNascInput.value);
        }
    }
    
    // Configurar busca de CEP
    const buscarCepBtn = document.getElementById('buscarCep');
    if (buscarCepBtn) {
        buscarCepBtn.addEventListener('click', buscarCEP);
    }
    
    // Configurar toggles visuais
    const cargoIndicadoToggle = document.getElementById('select-indicated-cargo');
    const cargoCheckboxes = document.getElementById('cargo-indicado-checkboxes');
    
    if (cargoIndicadoToggle && cargoCheckboxes) {
        cargoIndicadoToggle.addEventListener('click', function() {
            cargoCheckboxes.style.display = cargoCheckboxes.style.display === 'none' ? 'block' : 'none';
        });
    }
    
    // Otimização: Usar delegação de eventos para reduzir o número de listeners
    document.addEventListener('click', function(e) {
        // Manipular cliques em botões ou elementos específicos
        if (e.target.matches('#viewCurriculo')) {
            const curriculoUrl = e.target.dataset.curriculo;
            if (curriculoUrl) {
                document.getElementById('curriculoIframe').src = curriculoUrl;
                new bootstrap.Modal(document.getElementById('curriculoModal')).show();
            }
        }
    });
    
    // Otimização: Usar evento input com debounce para campos de texto
    const formFields = document.querySelectorAll('input[type="text"], input[type="email"], textarea');
    formFields.forEach(field => {
        field.addEventListener('input', debounce(function() {
            formState.hasUnsavedChanges = true;
        }, 500));
    });
});

// Exportar funções que podem ser necessárias em outros scripts
window.calculaIdade = calcularIdade;
window.buscarCEP = buscarCEP; 