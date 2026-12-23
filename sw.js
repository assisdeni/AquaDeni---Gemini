// Nome do "cofre" onde o navegador vai guardar os arquivos do app
const CACHE_NAME = 'aquadeni-v1';

// Lista de arquivos essenciais que serão salvos para funcionar offline
const ARQUIVOS_PARA_CACHE = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

// Evento de instalação: baixa e salva todos os arquivos listados acima
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ARQUIVOS_PARA_CACHE);
        })
    );
});

// Evento de busca: quando o app pede um arquivo, tenta entregar o que está salvo no cache primeiro
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((respostaCache) => {
            // Se encontrou no cache, retorna ele (funciona offline); senão, busca na internet
            return respostaCache || fetch(event.request);
        })
    );
});