importScripts('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest');

const MODEL_PATH = `yolov5n_web_model/model.json`;
const LABELS_PATH = `yolov5n_web_model/labels.json`;
const INPUT_SIZE = 640;
const CLASS_THRESHOLD = 0.4;

let _labels = [];
let _model = null;

async function loadModel() {
    await tf.ready();

    _labels = await (await fetch(LABELS_PATH)).json();
    _model = await tf.loadGraphModel(MODEL_PATH);

    const dummyInput = tf.ones(_model.inputs[0].shape);
    await _model.executeAsync(dummyInput);
    tf.dispose(dummyInput);

}

function preprocessImage(input) {
    return tf.tidy(() => {
        const image = tf.browser.fromPixels(input);

        return tf.image.resizeBilinear(image, [INPUT_SIZE, INPUT_SIZE])
            .div(255)
            .expandDims(0)

    })
}

async function runInference(input) {
    const output = await _model.executeAsync(input);
    tf.dispose(input);
    
    const[boxes, scores, classes] = output.slice(0, 3);
    const [boxesData, scoresData, classesData] = await Promise.all([
        boxes.data(),
        scores.data(),
        classes.data()
    ]);

    output.forEach(t => t.dispose());

    return {
        boxes: boxesData,
        scores: scoresData,
        classes: classesData
    }
}

/*
* Filtra e processa as predições:
* - Aplica o limiar de confiança (CLASS_THRESHOLD)
* - Filtra apenas a classe desejada (exemplo: 'kite')
* - Converte coordenadas normalizadas para pixels reais
* - Calcula o centro do bounding box

* Uso de generator (function*):
* - Permite enviar cada predição assim que processada, sem criar lista intermediária
* /
*/

function * processPredictions({ boxes, scores, classes }, width, height) {
    for (let i = 0; i < scores.length; i++) {
        if (scores[i] < CLASS_THRESHOLD) continue;

         const label = _labels[classes[i]]
         if(label !== 'kite') continue;

         let [x1, y1, x2, y2] = boxes.slice(i * 4, (i + 1) * 4);

         x1 *= width;
         y1 *= height;
         x2 *= width;
         y2 *= height;

         const boxWidth = x2 - x1;
         const boxHeight = y2 - y1;
         const centerX = x1 + boxWidth / 2;
         const centerY = y1 + boxHeight / 2;

         yield {
            x: centerX,
            y: centerY,
            score: (scores[i] * 100).toFixed(2),
         }
      
    }

}

loadModel()

self.onmessage = async ({ data }) => {
    if (data.type !== 'predict') return
    if (!_model) return;

    const input = preprocessImage(data.image);
    const {width, height} = data.image;

    const InferencesResults = await runInference(input);

    for (const prediction of processPredictions(InferencesResults, width, height)) {
            postMessage({
        type: 'prediction',
        ...prediction
    });
    }
};

console.log('🧠 YOLOv5n Web Worker initialized');
