# 🌤️ Céu — clima em tempo real

Aplicação de previsão do tempo com **céu dinâmico** que muda conforme a condição real e o horário do local buscado. Busca por cidade com sugestões, geolocalização, qualidade do ar e previsão de 5 dias.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-0-success)

**🔗 Demo ao vivo:** https://thepaulojorge.github.io/app-clima/
_(ajuste o link para o nome do repositório que você criar)_

![Prévia do app Céu](./screenshot.png)

---

## ✨ Funcionalidades

- 🔎 **Busca com autocomplete** — sugestões de cidades enquanto você digita
- 📍 **Geolocalização** — clima da sua posição atual em um clique
- 🌗 **Céu dinâmico** — o fundo reflete a condição real e se é dia ou noite no local
- 🌡️ **Dados completos** — temperatura, sensação, vento, umidade, índice UV e chuva
- 🌅 **Nascer e pôr do sol**
- 🍃 **Qualidade do ar (AQI)** com classificação por cor
- 📅 **Previsão de 5 dias**
- 📱 **Responsivo** — do desktop ao celular

---

## 🛠️ Destaques técnicos

Este projeto foi feito com atenção a detalhes que costumam faltar em apps de tutorial:

- **Debounce na busca** — as requisições só disparam quando o usuário para de digitar, evitando uma chamada por tecla.
- **Cancelamento de requisições obsoletas** (`AbortController`) — impede que uma resposta antiga chegue fora de ordem e sobrescreva a lista de sugestões errada.
- **Acessibilidade** — navegação da busca por teclado (setas, Enter e Esc) e atributos ARIA (`role="listbox"`, `aria-expanded`, `aria-activedescendant`) para leitores de tela.
- **Integração de duas fontes de dados** — previsão e qualidade do ar em endpoints separados, com a secundária isolada em `try/catch` para nunca derrubar a principal.
- **Ícones em SVG inline** — sem biblioteca de ícones.
- **`prefers-reduced-motion`** respeitado para quem prefere menos animações.
- **Zero dependências e sem build** — HTML, CSS e JavaScript puros.

---

## 🧰 Tecnologias

- HTML5, CSS3 (Grid, Flexbox, variáveis CSS) e JavaScript (ES6+)
- [Open-Meteo](https://open-meteo.com) — API gratuita de clima, geocodificação e qualidade do ar (sem chave)

---

## 🚀 Como rodar localmente

Como o botão de localização exige um "contexto seguro", o ideal é servir os arquivos por um servidor local (e não abrir com duplo clique).

**Opção 1 — VS Code:** instale a extensão **Live Server**, clique com o botão direito no `index.html` → _Open with Live Server_.

**Opção 2 — terminal (Python):**
```bash
python -m http.server
```
Depois acesse `http://localhost:8000`.

> Abrindo direto pelo `index.html` (`file://`), a busca por cidade funciona, mas a geolocalização pode ser bloqueada pelo navegador.

---

## 📁 Estrutura

```
app-clima/
├── index.html      # estrutura
├── style.css       # estilos e temas do céu
├── script.js       # lógica, chamadas de API e interações
└── README.md
```

---

## 🙌 Créditos

Dados meteorológicos fornecidos pela [Open-Meteo](https://open-meteo.com).

---

## 👤 Autor

**Paulo** — desenvolvedor front-end

LinkedIn: https://www.linkedin.com/in/paulo-jorge-295031163/
Portfólio: https://thepaulojorge.github.io/portfoliopaulojorge/
