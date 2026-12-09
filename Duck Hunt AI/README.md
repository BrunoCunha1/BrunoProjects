
# 🦆 Duck Hunt AI

Projeto inspirado no clássico **Duck Hunt**, desenvolvido com JavaScript e HTML5 utilizando PixiJS, com integração de Inteligência Artificial para detectar patos e automatizar a mira e os disparos durante a partida.

## 🚀 Sobre o projeto

O projeto utiliza TensorFlow.js e um modelo YOLOv5n para identificar automaticamente os patos exibidos na tela do jogo.

A aplicação captura periodicamente a imagem do canvas e encaminha os dados para um Web Worker, responsável por executar o modelo de detecção e processar os resultados sem bloquear a interface principal.

A partir das detecções, o sistema calcula o centro de cada bounding box, converte as coordenadas para a posição correspondente no jogo e executa automaticamente a movimentação da mira e o disparo.

## ⚙️ Como funciona

1. **Captura da tela:** a cada 200 ms, o canvas do jogo é capturado.
2. **Processamento paralelo:** a imagem é enviada para um Web Worker.
3. **Detecção com IA:** o modelo YOLOv5n identifica os objetos pertencentes à classe treinada.
4. **Filtragem:** as previsões são selecionadas conforme o índice de confiança.
5. **Cálculo das coordenadas:** o centro de cada objeto é obtido por meio da bounding box:

   ```javascript
   const centerX = (x1 + x2) / 2;
   const centerY = (y1 + y2) / 2;
   ```

6. **Automação:** as coordenadas são convertidas para a posição real do jogo, movimentando a mira e acionando o disparo por meio do método `handleClick`.

## 🛠️ Tecnologias utilizadas

- **JavaScript** — lógica e comportamento da aplicação.
- **HTML5 Canvas** — renderização e captura da tela do jogo.
- **PixiJS** — renderização gráfica e animações.
- **TensorFlow.js** — execução do modelo de Inteligência Artificial.
- **YOLOv5n** — detecção e localização dos patos.
- **Web Workers** — processamento em segundo plano.

## 🧠 Conceitos aplicados

- Visão computacional.
- Detecção de objetos com Inteligência Artificial.
- Processamento assíncrono e paralelo.
- Comunicação entre Main Thread e Web Worker.
- Manipulação de imagens e canvas.
- Conversão de coordenadas e bounding boxes.
- Automação de interações em jogos.

## 🎯 Objetivo

Explorar a integração entre desenvolvimento web e Inteligência Artificial, aplicando técnicas de visão computacional para reconhecer elementos visuais e automatizar interações em tempo real.

---

**Desenvolvido como projeto pessoal de estudo e experimentação.** 🚀
