# Weathie - Retro Desktop Weather App

O Weathie é uma aplicação *Desktop* super leve e com um design retro (8-bits) que fornece dados meteorológicos em tempo real e uma previsão para 5 dias.
Foi desenvolvida inteiramente com JavaScript puro e empacotada para ambiente *Desktop* usando **Electron**.

## Funcionalidades
* **Pesquisa de Cidades:** Encontra a temperatura e estado do tempo de qualquer cidade do mundo.
* **Previsão a 5 dias:** Cartões com a previsão diária (sempre ao meio-dia).

## Tecnologias Utilizadas
* **Framework Desktop:** Electron.js
* **Frontend:** HTML5, Vanilla JavaScript, CSS3 (com fontes Google e imagens da minha autoria).
* **API de Dados:** Fetch API conectada ao [OpenWeatherMap](https://openweathermap.org/)

## Como Executar o Weathie Localmente
### 1. Pré-Requisitos
* Ter o [Node.js](https://nodejs.org/) instalado.
* Criar conta no OperWeatherMap para obter a chave de API.
### 2. Instalação
* Clone o repositório e aceda à pasta:
```
git clone https://github.com/alexandra-cardoso/weathie.git
cd weathie
```
* Instale as dependências do Electron:
```
npm install
```
### 3. Configurar a API
Crie um ficheiro `.env` na raiz do projeto e adicione a sua chame privada do OperWeatherMap:
```
WEATHER_API_KEY = sua_chave_do_openweather;
```
### 4. Arrancar a Aplicação
Inicie a app no seu desktop com:
```
npm start
```