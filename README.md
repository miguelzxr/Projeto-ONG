# Solidariza Fafic
 
O meu site Site institucional de uma ONG de proteção animal, desenvolvido para a disciplina de Introdução à Computação.
 
Na primeira etapa foram feitos a estrutura HTML e o design(CSS. Nesta terceira nota, o site ficou mais dinamico com JavaScript e consumo de APIs.
 
## Funcionalidades escolhidas
 
### 1. Conversor de doação AwesomeAPI
Na seção doação, o usuário digita um valor em reais e escolhe Dólar (USD) ou Euro (EUR).
- O `script.js` busca a cotação atual em `https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL`.
- O valor é dividido pelo campo `bid` (quanto vale 1 moeda em reais) e exibido.
 
### 2. Formulário "Seja um Voluntário" com ViaCEP
- **Validação em tempo real** (a cada tecla): nome e sobrenome, e-mail válido, senha com no mínimo 8 caracteres, CEP e número.
- Os campos ficam com borda verde (válido) ou vermelha (inválido), com mensagem de erro abaixo.
- Ao digitar o CEP (00000-000), o JS consulta `https://viacep.com.br/ws/{cep}/json/` e preenche rua, bairro, cidade e UF.
- No envio, os campos são validados novamente e uma mensagem de sucesso aparece na tela.
 
### 3. Mapa interativo (Leaflet.js)
Na seção Mapa, um mapa do site exibe a localização da ONG com um marcador. As coordenadas ficam na constante LOCAL_ONG do script.js.
 
## Estrutura
 
```
├── index.html
├── style.css
├── script.js
├── README.md
└── img/
```
 
ferrementas
HTML, CSS, JavaScript , APIs: [AwesomeAPI](https://docs.awesomeapi.com.br/api-de-moedas), [ViaCEP](https://viacep.com.br/) e [Leaflet.js](https://leafletjs.com/).

 