import { PALAVRAS_RUINS } from './palavrasruins.js';

// Obter os elementos do DOM
const botaoExtrair = document.getElementById('botao-palavrachave');
const campoResultado = document.getElementById('resultado-palavrachave');

// Adicionar evento de clique no botão
botaoExtrair.addEventListener('click', function() {
    const texto = document.getElementById('entrada-de-texto').value.trim();

    // Verifica se o campo de texto está vazio
    if (texto === '') {
        campoResultado.textContent = 'Por favor, insira um texto válido!';
        return;
    }

    // Processa o texto
    const palavrasChave = processaTexto(texto);

    // Exibe o resultado
    campoResultado.textContent = palavrasChave.join(', ');
});

// Função para processar o texto
function processaTexto(texto) {
    // Dividir o texto em palavras com base em caracteres não-letras
    let palavras = texto.split(/\P{L}+/u);

    // Converter todas as palavras para minúsculas
    palavras = palavras.map(palavra => palavra.toLowerCase());

    // Filtrar as palavras ruins
    palavras = tiraPalavrasRuins(palavras);

    // Contar a frequência das palavras
    const frequencias = contaFrequencias(palavras);

    // Ordenar as palavras pela frequência
    const ordenadas = Object.keys(frequencias).sort((a, b) => frequencias[b] - frequencias[a]);

    // Retornar as 10 palavras mais frequentes
    return ordenadas.slice(0, 10);
}

// Função para contar a frequência das palavras
function contaFrequencias(palavras) {
    const frequencias = {};
    palavras.forEach(palavra => {
        frequencias[palavra] = frequencias[palavra] ? frequencias[palavra] + 1 : 1;
    });
    return frequencias;
}

// Função para remover as palavras "ruins"
function tiraPalavrasRuins(palavras) {
    return palavras.filter(palavra => !PALAVRAS_RUINS.has(palavra) && palavra.length > 2);
}