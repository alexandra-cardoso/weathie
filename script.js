require('dotenv').config();
const APIkey = process.env.WEATHER_API_KEY;

function buscarTempo(cidade) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${APIkey}&units=metric&lang=pt`;
    const fore = `https://api.openweathermap.org/data/2.5/forecast?q=${cidade}&appid=${APIkey}&units=metric&lang=pt`;

    fetch(url).then(resposta => resposta.json()).then(dados => {
        if(dados.cod === "404") {
            document.getElementById('temperatura').textContent ="???";
            document.getElementById('descricao').textContent="Cidade não encontrada";
            return;
        }

        const temperatura = Math.round(dados.main.temp);
        const descricao = dados.weather[0].description;
        
        document.getElementById('temperatura').textContent = `${temperatura}ºC`;
        document.getElementById('descricao').textContent = descricao;
    }).catch(erro => {
        console.error('Ocorreu um erro:', erro);
        document.getElementById('descricao').textContent = "Ups! Não foi possível regastar os dados pedidos";
    });

    fetch(fore).then(resposta => resposta.json()).then(dados => {
        if(dados.cod === "404") return;

        const prev = dados.list.filter(item => item.dt_txt.includes('12:00:00'));
        const cartoes = document.querySelectorAll('.card');
        cartoes.forEach((cartao, index) => {
            if(prev[index]) {
                const temp = Math.round(prev[index].main.temp);
                cartao.textContent = `${temp}ºC`;
            }
        });
    }).catch (erro => console.error('Erro na previsão:', erro));
}

buscarTempo('Lisboa');
document.getElementById('cityInput').addEventListener('keypress', (evento => {
    if(evento.key === 'Enter') {
        const cidade=document.getElementById('cityInput').value;
        buscarTempo(cidade)
    }
}));