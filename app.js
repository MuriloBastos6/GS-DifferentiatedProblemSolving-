// Data Models
const model1Data = {
  name: "Modelo 1: Curva Exponencial",
  formula: "K(t) = 100(1 - e^(-0.2t))",
  description: "Representa aprendizado inicial rápido que se estabiliza rapidamente. Ideal para habilidades técnicas e necessidades imediatas de competência.",
  characteristics: [
    "Aprendizado rápido no início",
    "Alta taxa inicial: 20 unidades/semana",
    "Desaceleração contínua",
    "Aproxima-se de 100% assintoticamente"
  ],
  times: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 26, 28, 30, 32, 34, 35],
  knowledge: [0, 18.13, 32.97, 45.12, 55.07, 63.21, 70.05, 75.81, 80.64, 84.65, 86.47, 88.08, 89.51, 90.81, 91.99, 95.02, 96.08, 96.83, 97.41, 97.89, 98.17, 98.76, 99.18, 99.49, 99.71, 99.75, 99.88, 99.93, 99.95],
  learningRates: [20.00, 16.41, 13.46, 11.05, 9.07, 7.44, 6.10, 5.00, 4.10, 3.36, 2.74, 2.25, 1.84, 1.51, 1.24, 1.00, 0.82, 0.68, 0.56, 0.46, 0.37, 0.25, 0.17, 0.11, 0.08, 0.05, 0.03, 0.02, 0.01],
  milestones: [
    { level: 50, time: 3.47 },
    { level: 75, time: 6.93 },
    { level: 90, time: 11.51 },
    { level: 95, time: 14.98 },
    { level: 99, time: 23.03 }
  ],
  color: '#1FB8CD'
};

const model2Data = {
  name: "Modelo 2: Curva Logística",
  formula: "K(t) = 100 / (1 + e^(-0.3(t-10)))",
  description: "Curva em S com fases de aceleração, aprendizado máximo e desaceleração. Ideal para competências complexas que exigem compreensão profunda.",
  characteristics: [
    "Três fases distintas: aceleração, aprendizado rápido, desaceleração",
    "Taxa máxima em t=10: 7.5 unidades/semana",
    "Ponto de inflexão em 50% e semana 10",
    "Mais realista para liderança e soft skills"
  ],
  times: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 26, 28, 30, 32, 34, 35],
  knowledge: [4.74, 6.54, 8.98, 12.31, 16.74, 22.34, 30.02, 39.59, 50.55, 61.41, 72.00, 80.01, 86.67, 91.28, 94.49, 96.69, 97.97, 98.68, 99.10, 99.34, 99.50, 99.70, 99.82, 99.89, 99.93, 99.96, 99.98, 99.99, 100.00],
  learningRates: [1.36, 1.87, 2.56, 3.49, 4.74, 6.36, 8.39, 10.68, 12.84, 14.46, 7.50, 4.47, 1.86, 0.87, 0.42, 0.20, 0.10, 0.05, 0.02, 0.01, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 0.00],
  milestones: [
    { level: 50, time: 10.00 },
    { level: 75, time: 13.66 },
    { level: 90, time: 17.32 },
    { level: 95, time: 19.81 },
    { level: 99, time: 25.32 }
  ],
  color: '#5D878F'
};

const phases = [
  { name: "Aprendizado Inicial Rápido", range: "Semanas 0-5", description: "Alto engajamento, absorção rápida de conceitos, progresso visível", color: "#1FB8CD" },
  { name: "Fase de Aceleração", range: "Semanas 5-10", description: "Construção sobre fundamentos, compreensão mais profunda, aplicação de conhecimento", color: "#5D878F" },
  { name: "Fase de Consolidação", range: "Semanas 10-15", description: "Taxa máxima de aprendizado, integração de conceitos, aplicação prática", color: "#944454" },
  { name: "Fase de Estabilização", range: "Semanas 15-30", description: "Melhorias incrementais, desenvolvimento de expertise, busca pela maestria", color: "#D2BA4C" }
];

// State
let currentModel = 'model1';
let currentView = 'curve';
let mainChart = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  initializeModelSelector();
  initializeViewTabs();
  initializeSlider();
  updateModelInfo();
  updateMilestones();
  createChart();
  updateStats(10);
});

// Model Selection
function initializeModelSelector() {
  const modelButtons = document.querySelectorAll('.model-btn');
  modelButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      modelButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentModel = this.dataset.model;
      updateModelInfo();
      updateMilestones();
      updateChart();
      const slider = document.getElementById('timeSlider');
      updateStats(parseFloat(slider.value));
    });
  });
}

// View Tabs
function initializeViewTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      tabButtons.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentView = this.dataset.view;
      updateChart();
    });
  });
}

// Slider
function initializeSlider() {
  const slider = document.getElementById('timeSlider');
  slider.addEventListener('input', function() {
    updateStats(parseFloat(this.value));
    updateChart();
  });
}

// Update Model Info
function updateModelInfo() {
  const data = currentModel === 'model1' ? model1Data : model2Data;
  document.getElementById('formula').textContent = data.formula;
  document.getElementById('description').textContent = data.description;
  
  const charList = document.getElementById('characteristics');
  charList.innerHTML = '';
  data.characteristics.forEach(char => {
    const li = document.createElement('li');
    li.textContent = char;
    charList.appendChild(li);
  });
}

// Update Milestones
function updateMilestones() {
  const data = currentModel === 'model1' ? model1Data : model2Data;
  const list = document.getElementById('milestonesList');
  list.innerHTML = '';
  
  data.milestones.forEach(milestone => {
    const li = document.createElement('li');
    li.className = 'milestone-item';
    li.innerHTML = `
      <span class="milestone-label">${milestone.level}% de conhecimento</span>
      <span class="milestone-value">${milestone.time.toFixed(1)} semanas</span>
    `;
    list.appendChild(li);
  });
}

// Interpolate value
function interpolateValue(t, times, values) {
  if (t <= times[0]) return values[0];
  if (t >= times[times.length - 1]) return values[values.length - 1];
  
  for (let i = 0; i < times.length - 1; i++) {
    if (t >= times[i] && t <= times[i + 1]) {
      const ratio = (t - times[i]) / (times[i + 1] - times[i]);
      return values[i] + ratio * (values[i + 1] - values[i]);
    }
  }
  return values[values.length - 1];
}

// Get phase for time
function getPhase(t) {
  if (t < 5) return phases[0];
  if (t < 10) return phases[1];
  if (t < 15) return phases[2];
  return phases[3];
}

// Calculate accumulated knowledge (integral approximation)
function calculateAccumulated(t, times, knowledge) {
  let accumulated = 0;
  for (let i = 0; i < times.length - 1; i++) {
    if (times[i] >= t) break;
    const dt = Math.min(times[i + 1], t) - times[i];
    const avgK = (knowledge[i] + knowledge[Math.min(i + 1, knowledge.length - 1)]) / 2;
    accumulated += avgK * dt;
  }
  return accumulated;
}

// Update Stats
function updateStats(t) {
  const data = currentModel === 'model1' ? model1Data : model2Data;
  const knowledge = interpolateValue(t, data.times, data.knowledge);
  const rate = interpolateValue(t, data.times, data.learningRates);
  const accumulated = calculateAccumulated(t, data.times, data.knowledge);
  const phase = getPhase(t);
  
  document.getElementById('timeValue').textContent = `${t.toFixed(1)} semanas`;
  document.getElementById('knowledgeValue').textContent = `${knowledge.toFixed(1)}%`;
  document.getElementById('rateValue').textContent = rate.toFixed(2);
  document.getElementById('accumulatedValue').textContent = accumulated.toFixed(0);
  document.getElementById('phaseValue').textContent = phase.name.split(' ')[0];
  document.getElementById('phaseTitle').textContent = phase.name;
  document.getElementById('phaseDescription').textContent = phase.description;
}

// Create Chart
function createChart() {
  const ctx = document.getElementById('mainChart').getContext('2d');
  const data = currentModel === 'model1' ? model1Data : model2Data;
  
  mainChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.times,
      datasets: [{
        label: data.name,
        data: data.knowledge,
        borderColor: data.color,
        backgroundColor: data.color + '20',
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        },
        title: {
          display: true,
          text: 'Curva de Aprendizado ao Longo do Tempo',
          font: { size: 16, weight: 'bold' }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Tempo de Estudo (semanas)'
          },
          grid: { color: 'rgba(0,0,0,0.05)' }
        },
        y: {
          title: {
            display: true,
            text: 'Nível de Conhecimento (%)'
          },
          min: 0,
          max: 105,
          grid: { color: 'rgba(0,0,0,0.05)' }
        }
      }
    }
  });
}

// Update Chart
function updateChart() {
  if (!mainChart) return;
  
  const data = currentModel === 'model1' ? model1Data : model2Data;
  const slider = document.getElementById('timeSlider');
  const currentTime = parseFloat(slider.value);
  
  if (currentView === 'curve') {
    // Learning curve view
    mainChart.data.labels = data.times;
    mainChart.data.datasets = [{
      label: data.name,
      data: data.knowledge,
      borderColor: data.color,
      backgroundColor: data.color + '20',
      borderWidth: 3,
      tension: 0.4,
      pointRadius: data.times.map(t => t === Math.round(currentTime) ? 8 : 4),
      pointHoverRadius: 6,
      fill: true
    }];
    mainChart.options.plugins.title.text = 'Curva de Aprendizado ao Longo do Tempo';
    mainChart.options.scales.y.title.text = 'Nível de Conhecimento (%)';
    mainChart.options.scales.y.max = 105;
    
  } else if (currentView === 'rate') {
    // Learning rate view (derivative)
    mainChart.data.labels = data.times;
    mainChart.data.datasets = [{
      label: 'Taxa de Aprendizado (Derivada)',
      data: data.learningRates,
      borderColor: '#FFC185',
      backgroundColor: '#FFC18520',
      borderWidth: 3,
      tension: 0.4,
      pointRadius: data.times.map(t => t === Math.round(currentTime) ? 8 : 4),
      pointHoverRadius: 6,
      fill: true
    }];
    mainChart.options.plugins.title.text = 'Taxa de Aprendizado (Velocidade)';
    mainChart.options.scales.y.title.text = 'Taxa (unidades de conhecimento/semana)';
    mainChart.options.scales.y.max = Math.max(...data.learningRates) * 1.2;
    
  } else if (currentView === 'comparison') {
    // Comparison view
    mainChart.data.labels = model1Data.times;
    mainChart.data.datasets = [
      {
        label: model1Data.name,
        data: model1Data.knowledge,
        borderColor: model1Data.color,
        backgroundColor: model1Data.color + '20',
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 3,
        fill: false
      },
      {
        label: model2Data.name,
        data: model2Data.knowledge,
        borderColor: model2Data.color,
        backgroundColor: model2Data.color + '20',
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 3,
        fill: false
      }
    ];
    mainChart.options.plugins.title.text = 'Comparação de Modelos de Aprendizado';
    mainChart.options.scales.y.title.text = 'Nível de Conhecimento (%)';
    mainChart.options.scales.y.max = 105;
  }
  
  mainChart.update();
}

// Toggle Comparison
function toggleComparison() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(b => b.classList.remove('active'));
  const comparisonTab = document.querySelector('[data-view="comparison"]');
  comparisonTab.classList.add('active');
  currentView = 'comparison';
  updateChart();
}