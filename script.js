// Obtém a data local no formato AAAA-MM-DD (evita problemas de fuso horário ao virar o dia)
function obterDataLocal() {
    const agora = new Date();
    const ano = agora.getFullYear();
    const mes = String(agora.getMonth() + 1).padStart(2, '0');
    const dia = String(agora.getDate()).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
}

// Seleciona os elementos HTML que já existiam para registrar e mostrar os copos
const btn = document.getElementById('btnRegistrar');
const span = document.getElementById('coposConsumidos');

// Seleciona os novos elementos HTML da seção "Meta do dia"
const inputMeta = document.getElementById('inputMeta');
const preenchimentoBarra = document.getElementById('preenchimentoBarra');
const textoProgresso = document.getElementById('textoProgresso');

// Recupera os copos salvos no navegador; se não houver nada salvo, começa em 0
const salvo = localStorage.getItem('copos');
let copos = Number(salvo) || 0;

// Recupera a meta salva no navegador; se não houver nada salvo, usa 8 como padrão
const metaSalva = localStorage.getItem('meta');
let meta = Number(metaSalva) || 8;
inputMeta.value = meta;

// Verifica se o dia mudou desde a última vez que o app foi aberto
const dataSalva = localStorage.getItem('data');
const hoje = obterDataLocal();

if (dataSalva !== hoje) {
    copos = 0;
    localStorage.setItem('copos', copos);
    localStorage.setItem('data', hoje);
}

// Calcula a porcentagem, atualiza a largura da barra azul e o texto de resumo na tela
function atualizarTela() {
    span.textContent = copos;

    const porcentagem = Math.min(Math.round((copos / meta) * 100), 100);
    preenchimentoBarra.style.width = `${porcentagem}%`;
    textoProgresso.textContent = `${copos} / ${meta} copos (${porcentagem}%)`;
}

// Atualiza a tela assim que a página carrega
atualizarTela();

// Verifica se virou o dia enquanto o app estava aberto e zera apenas os copos (mantém a meta)
function verificarNovoDia() {
    const dataAtual = obterDataLocal();
    const dataSalva = localStorage.getItem('data');

    if (dataAtual !== dataSalva) {
        copos = 0;
        localStorage.setItem('copos', copos);
        localStorage.setItem('data', dataAtual);
        atualizarTela();
    }
}

// Soma 1 copo, salva no navegador e atualiza a barra e os textos ao clicar no botão
btn.addEventListener('click', () => {
    copos = copos + 1;
    localStorage.setItem('copos', copos);
    localStorage.setItem('data', obterDataLocal());
    atualizarTela();
});

// Salva a nova meta e atualiza a barra sempre que o usuário altera o número no campo
inputMeta.addEventListener('input', () => {
    const novaMeta = Number(inputMeta.value);

    // Só aplica e salva se for um número válido (maior que zero)
    if (novaMeta > 0) {
        meta = novaMeta;
        localStorage.setItem('meta', meta);
        atualizarTela();
    }
});

// Continua verificando a mudança de dia automaticamente a cada 30 segundos
setInterval(verificarNovoDia, 30000);

console.log('AquaDeni está funcionando!');

// Verifica se o navegador suporta Service Worker e registra o sw.js para habilitar o modo offline
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
        .then(() => console.log('Service Worker registrado com sucesso!'))
        .catch((erro) => console.log('Erro ao registrar Service Worker:', erro));
    }