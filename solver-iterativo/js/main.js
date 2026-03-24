let chart;
let comparisonChart;
let matrixGenerated = false;

// ===== EVENT LISTENERS =====
document.getElementById('darkBtn').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// Guía Modal
document.getElementById('guideBtn').addEventListener('click', () => {
  document.getElementById('guideModal').classList.add('active');
});

document.getElementById('guideClose').addEventListener('click', () => {
  document.getElementById('guideModal').classList.remove('active');
});

// Ejemplos Modal
document.getElementById('exampleBtn').addEventListener('click', () => {
  document.getElementById('examplesModal').classList.add('active');
});

document.getElementById('examplesClose').addEventListener('click', () => {
  document.getElementById('examplesModal').classList.remove('active');
});

// Cargar ejemplos
document.querySelectorAll('.example-card').forEach(card => {
  card.addEventListener('click', () => {
    const exampleType = card.dataset.example;
    loadExampleByType(exampleType);
    document.getElementById('examplesModal').classList.remove('active');
  });
});

// Cerrar modales al hacer click fuera
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

// Method buttons selection
document.querySelectorAll('.method-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('method').value = btn.dataset.method;
    toggleOmega();
  });
});

document.getElementById('size').addEventListener('change', (e) => {
  document.getElementById('sizeRange').value = e.target.value;
});

document.getElementById('sizeRange').addEventListener('input', (e) => {
  document.getElementById('size').value = e.target.value;
});

document.getElementById('generateBtn').addEventListener('click', generateMatrix);

// Botones rápidos
document.getElementById('randomMatrixBtn').addEventListener('click', () => {
  generateMatrix();
  fillRandomMatrix();
});

document.getElementById('identityBtn').addEventListener('click', () => {
  generateMatrix();
  fillIdentityMatrix();
});

document.getElementById('diagonalBtn').addEventListener('click', () => {
  generateMatrix();
  fillDiagonallyDominantMatrix();
});

document.getElementById('hilbertBtn').addEventListener('click', () => {
  generateMatrix();
  fillHilbertMatrix();
});

document.getElementById('omega').addEventListener('change', (e) => {
  document.getElementById('omegaRange').value = e.target.value;
});

document.getElementById('omegaRange').addEventListener('input', (e) => {
  document.getElementById('omega').value = e.target.value;
});

document.getElementById('method').addEventListener('change', toggleOmega);
document.getElementById('solveBtn').addEventListener('click', solve);
document.getElementById('compareBtn').addEventListener('click', compareAllMethods);
document.getElementById('resetBtn').addEventListener('click', () => location.reload());

// Sincronizar sliders con inputs
document.getElementById('sizeRange').addEventListener('input', (e) => {
  document.getElementById('size').value = e.target.value;
});

document.getElementById('omegaRange').addEventListener('input', (e) => {
  document.getElementById('omega').value = e.target.value;
});

// ===== UTILITIES =====
function toggleOmega() {
  const omegaContainer = document.getElementById('omegaContainer');
  if (document.getElementById('method').value === 'SOR') {
    omegaContainer.classList.add('active');
  } else {
    omegaContainer.classList.remove('active');
  }
}

function generateMatrix() {
  const n = parseInt(document.getElementById('size').value);
  const container = document.getElementById('matrixInputs');
  container.innerHTML = '';
  
  for (let i = 0; i < n; i++) {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'matrix-row';
    
    for (let j = 0; j < n; j++) {
      const input = document.createElement('input');
      input.type = 'number';
      input.value = 0;
      input.id = `a-${i}-${j}`;
      input.placeholder = `a${i}${j}`;
      rowDiv.appendChild(input);
    }
    
    const separator = document.createElement('div');
    separator.className = 'matrix-separator';
    separator.textContent = '|';
    rowDiv.appendChild(separator);
    
    const bInput = document.createElement('input');
    bInput.type = 'number';
    bInput.value = 0;
    bInput.id = `b-${i}`;
    bInput.placeholder = `b${i}`;
    rowDiv.appendChild(bInput);
    
    container.appendChild(rowDiv);
  }
  
  document.getElementById('x0').value = Array(n).fill(0).join(',');
  matrixGenerated = true;
  clearResults();
  showNotification('✅ Matriz generada correctamente', 'success');
}

// Funciones para generar matrices especiales
function fillRandomMatrix() {
  const n = parseInt(document.getElementById('size').value);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      document.getElementById(`a-${i}-${j}`).value = (Math.random() * 20 - 10).toFixed(2);
    }
    document.getElementById(`b-${i}`).value = (Math.random() * 20 - 10).toFixed(2);
  }
  showNotification('🎲 Matriz aleatoria generada', 'success');
}

function fillIdentityMatrix() {
  const n = parseInt(document.getElementById('size').value);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      document.getElementById(`a-${i}-${j}`).value = (i === j) ? 1 : 0;
    }
    // Solución conocida para identidad
    document.getElementById(`b-${i}`).value = (i + 1);
  }
  showNotification('📋 Matriz identidad generada (solución: x = [1, 2, 3, ...])', 'success');
}

function fillDiagonallyDominantMatrix() {
  const n = parseInt(document.getElementById('size').value);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) {
        // Diagonal dominante fuerte
        document.getElementById(`a-${i}-${j}`).value = (10 + Math.random() * 10).toFixed(2);
      } else {
        document.getElementById(`a-${i}-${j}`).value = (Math.random() * 2 - 1).toFixed(2);
      }
    }
    document.getElementById(`b-${i}`).value = (Math.random() * 20 - 10).toFixed(2);
  }
  showNotification('📐 Matriz diagonal dominante generada (convergencia garantizada)', 'success');
}

function fillHilbertMatrix() {
  const n = parseInt(document.getElementById('size').value);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      document.getElementById(`a-${i}-${j}`).value = (1 / (i + j + 1)).toFixed(4);
    }
    document.getElementById(`b-${i}`).value = ((i + 1) / (2 * (i + 1) + 1)).toFixed(4);
  }
  showNotification('⚠️ Matriz de Hilbert generada (mal acondicionada - difícil de resolver)', 'info');
}

function clearResults() {
  document.getElementById('results').classList.remove('active');
  document.getElementById('solution').innerHTML = '';
  document.getElementById('stats').innerHTML = '';
  document.getElementById('iterations').innerHTML = '';
}

function parseMatrix(n) {
  let A = [], b = [];
  
  for (let i = 0; i < n; i++) {
    let row = [];
    for (let j = 0; j < n; j++) {
      const input = document.getElementById(`a-${i}-${j}`);
      if (!input) {
        showError('❌ Debe generar la matriz primero');
        return null;
      }
      const val = parseFloat(input.value);
      if (isNaN(val)) {
        showError('❌ Todos los valores deben ser numéricos');
        return null;
      }
      row.push(val);
    }
    A.push(row);
    const bInput = document.getElementById(`b-${i}`);
    const bi = parseFloat(bInput.value);
    if (isNaN(bi)) {
      showError('❌ Vector b debe contener números válidos');
      return null;
    }
    b.push(bi);
  }
  return { A, b };
}

function parseVectorX0() {
  const n = parseInt(document.getElementById('size').value);
  let x0Str = document.getElementById('x0').value.trim();
  
  if (!x0Str) {
    return Array(n).fill(0);
  }
  
  let x0 = x0Str.split(',').map(v => {
    const parsed = parseFloat(v.trim());
    return isNaN(parsed) ? 0 : parsed;
  });
  
  while (x0.length < n) {
    x0.push(0);
  }
  
  return x0.slice(0, n);
}

function norm(v) {
  return Math.sqrt(v.reduce((sum, val) => sum + val * val, 0));
}

function maxNorm(v) {
  return Math.max(...v.map(val => Math.abs(val)));
}

function isDiagonallyDominant(A) {
  return A.every((row, i) => {
    const diag = Math.abs(row[i]);
    const sum = row.reduce((s, val, j) => j !== i ? s + Math.abs(val) : s, 0);
    return diag >= sum;
  });
}

function showError(message) {
  const errorDiv = document.getElementById('errorMsg');
  errorDiv.innerHTML = message;
  errorDiv.style.display = 'block';
}

function clearError() {
  document.getElementById('errorMsg').innerHTML = '';
  document.getElementById('errorMsg').style.display = 'none';
}

function showNotification(message, type = 'info') {
  const errorDiv = document.getElementById('errorMsg');
  errorDiv.innerHTML = message;
  errorDiv.style.display = 'block';
  
  if (type !== 'error') {
    setTimeout(() => {
      errorDiv.style.display = 'none';
    }, 3000);
  }
}

// ===== SOLVERS =====
function gaussSeidel(A, b, x0, tol, maxIter) {
  const n = b.length;
  let x = [...x0];
  let history = [];
  
  for (let k = 0; k < maxIter; k++) {
    let xNew = [...x];
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i) sum += A[i][j] * xNew[j];
      }
      xNew[i] = (b[i] - sum) / A[i][i];
    }
    const err = norm(xNew.map((v, i) => v - x[i]));
    history.push({ iter: k + 1, error: err, x: [...xNew] });
    if (err < tol) return { x: xNew, history, converged: true };
    x = xNew;
  }
  return { x, history, converged: false };
}

function sor(A, b, x0, tol, maxIter, omega) {
  const n = b.length;
  let x = [...x0];
  let history = [];
  
  for (let k = 0; k < maxIter; k++) {
    let xNew = [...x];
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i) sum += A[i][j] * xNew[j];
      }
      const gs = (b[i] - sum) / A[i][i];
      xNew[i] = (1 - omega) * x[i] + omega * gs;
    }
    const err = norm(xNew.map((v, i) => v - x[i]));
    history.push({ iter: k + 1, error: err, x: [...xNew] });
    if (err < tol) return { x: xNew, history, converged: true };
    x = xNew;
  }
  return { x, history, converged: false };
}

function conjugateGradient(A, b, x0, tol, maxIter) {
  const n = b.length;
  let x = [...x0];
  let r = b.map((bi, i) => bi - A[i].reduce((sum, aij, j) => sum + aij * x[j], 0));
  let p = [...r];
  let history = [];
  
  for (let k = 0; k < maxIter; k++) {
    const Ap = A.map(row => row.reduce((sum, aij, j) => sum + aij * p[j], 0));
    const rr = r.reduce((s, ri) => s + ri * ri, 0);
    const pAp = p.reduce((s, pi, i) => s + pi * Ap[i], 0);
    
    if (Math.abs(pAp) < 1e-14) break;
    
    const alpha = rr / pAp;
    let xNew = x.map((xi, i) => xi + alpha * p[i]);
    let rNew = r.map((ri, i) => ri - alpha * Ap[i]);
    const err = norm(rNew);
    history.push({ iter: k + 1, error: err, x: [...xNew] });
    
    if (err < tol) return { x: xNew, history, converged: true };
    
    const rrNew = rNew.reduce((s, ri) => s + ri * ri, 0);
    const beta = rrNew / rr;
    p = rNew.map((ri, i) => ri + beta * p[i]);
    x = xNew;
    r = rNew;
  }
  return { x, history, converged: false };
}

// ===== MAIN SOLVER =====
function solve() {
  if (!matrixGenerated) {
    showError('❌ Debe generar la matriz primero');
    return;
  }
  
  clearError();
  
  const n = parseInt(document.getElementById('size').value);
  const parsed = parseMatrix(n);
  if (!parsed) return;
  
  const { A, b } = parsed;
  const x0 = parseVectorX0();
  const tol = parseFloat(document.getElementById('tol').value);
  const maxIter = parseInt(document.getElementById('maxIter').value);
  const method = document.getElementById('method').value;
  const omega = parseFloat(document.getElementById('omega').value);
  
  // Validaciones
  if (A.some((row, i) => row[i] === 0)) {
    showError('❌ Error: Cero en la diagonal principal');
    return;
  }
  
  if (isNaN(tol) || tol <= 0) {
    showError('❌ Tolerancia debe ser un número positivo');
    return;
  }
  
  if (isNaN(maxIter) || maxIter <= 0) {
    showError('❌ Número máximo de iteraciones debe ser positivo');
    return;
  }
  
  if ((method === 'GS' || method === 'SOR') && !isDiagonallyDominant(A)) {
    showNotification('⚠️ Matriz no es diagonal dominante - convergencia no garantizada', 'warning');
  }
  
  // Iniciar resolución
  document.querySelector('.btn-success').disabled = true;
  document.querySelector('.btn-success').textContent = '⏳ Resolviendo...';
  
  // Usar setTimeout para permitir que la UI se actualice
  setTimeout(() => {
    let result;
    
    if (method === 'GS') result = gaussSeidel(A, b, x0, tol, maxIter);
    else if (method === 'SOR') result = sor(A, b, x0, tol, maxIter, omega);
    else if (method === 'CG') result = conjugateGradient(A, b, x0, tol, maxIter);
    
    displayResults(result, A, b, method, x0);
    
    document.querySelector('.btn-success').disabled = false;
    document.querySelector('.btn-success').textContent = '✅ Resolver Sistema';
  }, 100);
}

function displayResults(result, A, b, method, x0) {
  document.getElementById('results').classList.add('active');
  document.getElementById('comparisonChart').style.display = 'none'; // Ocultar gráfico comparativo
  
  // Calcular residuo y validación
  let residual = b.map((bi, i) => bi - A[i].reduce((sum, aij, j) => sum + aij * result.x[j], 0));
  const residualNorm = norm(residual);
  const finalError = result.history[result.history.length - 1].error;
  const iterations = result.history.length;
  
  // Verificar si es solución válida
  const isValidSolution = residualNorm < 0.01;
  const validationStatus = isValidSolution ? '✅ Solución válida' : '⚠️ Revisar resultado';
  
  // Solución mejorada
  const solutionHTML = `
    <h3>✅ Solución Encontrada</h3>
    <div class="solution-display">
      <div class="solution-values">
        ${result.x.map((v, i) => `<div class="solution-item"><span class="var-name">x<sub>${i}</sub></span> = <span class="var-value">${v.toFixed(6)}</span></div>`).join('')}
      </div>
      <div class="solution-check">
        <div class="check-item"><strong>${validationStatus}</strong></div>
        <div class="check-item">Residuo: ${residualNorm.toExponential(4)}</div>
      </div>
    </div>
  `;
  document.getElementById('solution').innerHTML = solutionHTML;
  
  // Estadísticas mejoradas
  const statsHTML = `
    <h3>📊 Resultados</h3>
    <div class="stats-display">
      <div class="stat-row">
        <span class="stat-label">Método:</span>
        <span class="stat-value">${method === 'GS' ? '⚡ Gauss-Seidel' : method === 'SOR' ? '🔄 SOR' : '📈 Gradiente Conjugado'}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Iteraciones:</span>
        <span class="stat-value">${iterations}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Error Final:</span>
        <span class="stat-value">${finalError.toExponential(4)}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Norma Residuo:</span>
        <span class="stat-value">${residualNorm.toExponential(4)}</span>
      </div>
      <div class="stat-row convergence">
        <span class="stat-label">Convergencia:</span>
        <span class="stat-value">${result.converged ? '✅ Sí' : '⚠️ No'}</span>
      </div>
    </div>
  `;
  document.getElementById('stats').innerHTML = statsHTML;
  
  // Badge de convergencia
  const badge = document.getElementById('convergenceStatus');
  if (result.converged) {
    badge.className = 'convergence-badge success';
    badge.textContent = '✅ Convergido';
  } else {
    badge.className = 'convergence-badge failed';
    badge.textContent = '⚠️ No convergido';
  }
  
  // Tabla de iteraciones (mostrar últimas 20)
  let html = '<h3>📈 Historial de Iteraciones</h3><table><thead><tr><th>Iteración</th><th>Error</th><th>Solución Aproximada</th></tr></thead><tbody>';
  const displayLimit = Math.min(20, result.history.length);
  const startIdx = Math.max(0, result.history.length - displayLimit);
  
  for (let i = startIdx; i < result.history.length; i++) {
    const h = result.history[i];
    html += `<tr>
      <td>${h.iter}</td>
      <td>${h.error.toExponential(4)}</td>
      <td>[${h.x.map(v => v.toFixed(4)).join(', ')}]</td>
    </tr>`;
  }
  
  html += '</tbody></table>';
  document.getElementById('iterations').innerHTML = html;
  
  // Gráfico
  const ctx = document.getElementById('chart').getContext('2d');
  const errors = result.history.map(h => h.error);
  const iterations_nums = result.history.map(h => h.iter);
  
  const gradient = ctx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
  gradient.addColorStop(1, 'rgba(99, 102, 241, 0.01)');
  
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: iterations_nums,
      datasets: [{
        label: 'Error de Aproximación',
        data: errors,
        borderColor: '#6366f1',
        backgroundColor: gradient,
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointHoverRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            font: { size: 12, weight: 'bold' }
          }
        }
      },
      scales: {
        y: {
          type: 'logarithmic',
          title: { display: true, text: 'Error (escala logarítmica)' }
        },
        x: {
          title: { display: true, text: 'Iteración' }
        }
      }
    }
  });
  
  // Scroll a resultados
  document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

function compareAllMethods() {
  if (!matrixGenerated) {
    showError('❌ Debe generar la matriz primero');
    return;
  }
  
  clearError();
  
  const n = parseInt(document.getElementById('size').value);
  const parsed = parseMatrix(n);
  if (!parsed) return;
  
  const { A, b } = parsed;
  const x0 = parseVectorX0();
  const tol = parseFloat(document.getElementById('tol').value);
  const maxIter = parseInt(document.getElementById('maxIter').value);
  const omega = parseFloat(document.getElementById('omega').value);
  
  // Validaciones
  if (A.some((row, i) => row[i] === 0)) {
    showError('❌ Error: Cero en la diagonal principal');
    return;
  }
  
  if (isNaN(tol) || tol <= 0) {
    showError('❌ Tolerancia debe ser un número positivo');
    return;
  }
  
  if (isNaN(maxIter) || maxIter <= 0) {
    showError('❌ Número máximo de iteraciones debe ser positivo');
    return;
  }
  
  // Desactivar botón
  document.getElementById('compareBtn').disabled = true;
  document.getElementById('compareBtn').textContent = '⏳ Comparando...';
  
  setTimeout(() => {
    // Ejecutar los 3 métodos
    const resultGS = gaussSeidel(A, b, x0, tol, maxIter);
    const resultSOR = sor(A, b, x0, tol, maxIter, omega);
    const resultCG = conjugateGradient(A, b, x0, tol, maxIter);
    
    displayComparison(resultGS, resultSOR, resultCG, A, b, x0, omega);
    
    document.getElementById('compareBtn').disabled = false;
    document.getElementById('compareBtn').textContent = '🔬 Comparar 3 Métodos';
  }, 100);
}

function displayComparison(resultGS, resultSOR, resultCG, A, b, x0, omega) {
  document.getElementById('results').classList.add('active');
  
  // Calcular residuos
  const residualGS = b.map((bi, i) => bi - A[i].reduce((sum, aij, j) => sum + aij * resultGS.x[j], 0));
  const residualSOR = b.map((bi, i) => bi - A[i].reduce((sum, aij, j) => sum + aij * resultSOR.x[j], 0));
  const residualCG = b.map((bi, i) => bi - A[i].reduce((sum, aij, j) => sum + aij * resultCG.x[j], 0));
  
  const residualNormGS = norm(residualGS);
  const residualNormSOR = norm(residualSOR);
  const residualNormCG = norm(residualCG);
  
  const iterGS = resultGS.history.length;
  const iterSOR = resultSOR.history.length;
  const iterCG = resultCG.history.length;
  
  const errorGS = resultGS.history[resultGS.history.length - 1].error;
  const errorSOR = resultSOR.history[resultSOR.history.length - 1].error;
  const errorCG = resultCG.history[resultCG.history.length - 1].error;
  
  // Encontrar mejor y peor
  const itersArray = [iterGS, iterSOR, iterCG];
  const minIters = Math.min(...itersArray);
  const maxIters = Math.max(...itersArray);
  
  const errorsArray = [errorGS, errorSOR, errorCG];
  const minError = Math.min(...errorsArray);
  const maxError = Math.max(...errorsArray);
  
  // Tabla comparativa
  let html = `
    <h3>🔬 Comparación de Métodos</h3>
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Método</th>
          <th>Iteraciones</th>
          <th>Error Final</th>
          <th>Residuo</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
  `;
  
  // Gauss-Seidel
  html += `<tr>
    <td class="method-name">⚡ Gauss-Seidel</td>
    <td ${iterGS === minIters ? 'class="comparison-best"' : iterGS === maxIters ? 'class="comparison-worst"' : ''}>${iterGS}</td>
    <td ${errorGS === minError ? 'class="comparison-best"' : errorGS === maxError ? 'class="comparison-worst"' : ''}>${errorGS.toExponential(4)}</td>
    <td>${residualNormGS.toExponential(4)}</td>
    <td>${resultGS.converged ? '✅ Convergió' : '⚠️ No'}</td>
  </tr>`;
  
  // SOR
  html += `<tr>
    <td class="method-name">🔄 SOR (ω=${omega.toFixed(2)})</td>
    <td ${iterSOR === minIters ? 'class="comparison-best"' : iterSOR === maxIters ? 'class="comparison-worst"' : ''}>${iterSOR}</td>
    <td ${errorSOR === minError ? 'class="comparison-best"' : errorSOR === maxError ? 'class="comparison-worst"' : ''}>${errorSOR.toExponential(4)}</td>
    <td>${residualNormSOR.toExponential(4)}</td>
    <td>${resultSOR.converged ? '✅ Convergió' : '⚠️ No'}</td>
  </tr>`;
  
  // Gradiente Conjugado
  html += `<tr>
    <td class="method-name">📈 Gradiente Conjugado</td>
    <td ${iterCG === minIters ? 'class="comparison-best"' : iterCG === maxIters ? 'class="comparison-worst"' : ''}>${iterCG}</td>
    <td ${errorCG === minError ? 'class="comparison-best"' : errorCG === maxError ? 'class="comparison-worst"' : ''}>${errorCG.toExponential(4)}</td>
    <td>${residualNormCG.toExponential(4)}</td>
    <td>${resultCG.converged ? '✅ Convergió' : '⚠️ No'}</td>
  </tr>`;
  
  html += `</tbody></table>`;
  
  // Tarjetas de estadísticas
  html += `
    <div class="comparison-stats">
      <div class="comparison-card">
        <h4>⚡ Gauss-Seidel</h4>
        <div class="stat">
          <span class="stat-label">Iteraciones:</span>
          <span class="stat-value">${iterGS}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Error:</span>
          <span class="stat-value">${errorGS.toExponential(4)}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Residuo:</span>
          <span class="stat-value">${residualNormGS.toExponential(4)}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Estado:</span>
          <span class="stat-value">${resultGS.converged ? '✅ OK' : '⚠️ Fallo'}</span>
        </div>
      </div>
      
      <div class="comparison-card">
        <h4>🔄 SOR</h4>
        <div class="stat">
          <span class="stat-label">Omega (ω):</span>
          <span class="stat-value">${omega.toFixed(2)}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Iteraciones:</span>
          <span class="stat-value">${iterSOR}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Error:</span>
          <span class="stat-value">${errorSOR.toExponential(4)}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Residuo:</span>
          <span class="stat-value">${residualNormSOR.toExponential(4)}</span>
        </div>
      </div>
      
      <div class="comparison-card">
        <h4>📈 Gradiente Conjugado</h4>
        <div class="stat">
          <span class="stat-label">Iteraciones:</span>
          <span class="stat-value">${iterCG}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Error:</span>
          <span class="stat-value">${errorCG.toExponential(4)}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Residuo:</span>
          <span class="stat-value">${residualNormCG.toExponential(4)}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Estado:</span>
          <span class="stat-value">${resultCG.converged ? '✅ OK' : '⚠️ Fallo'}</span>
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('comparisonTable').innerHTML = html;
  document.getElementById('comparisonTable').classList.add('active');
  
  // ===== GRÁFICO COMPARATIVO =====
  // Preparar datos para el gráfico
  const maxIterations = Math.max(
    resultGS.history.length,
    resultSOR.history.length,
    resultCG.history.length
  );
  
  // Crear lista de iteraciones
  const iterationLabels = Array.from({length: maxIterations}, (_, i) => i + 1);
  
  // Preparar datos de error para cada método
  const errorsGS = resultGS.history.map(h => h.error);
  const errorsSOR = resultSOR.history.map(h => h.error);
  const errorsCG = resultCG.history.map(h => h.error);
  
  // Crear gráfico
  const comparisonCtx = document.getElementById('comparisonCanvas').getContext('2d');
  
  // Destruir gráfico anterior si existe
  if (comparisonChart) comparisonChart.destroy();
  
  comparisonChart = new Chart(comparisonCtx, {
    type: 'line',
    data: {
      labels: iterationLabels,
      datasets: [
        {
          label: '⚡ Gauss-Seidel',
          data: errorsGS,
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99, 102, 241, 0.05)',
          borderWidth: 3,
          fill: false,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#6366f1',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 5
        },
        {
          label: '🔄 SOR',
          data: errorsSOR,
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245, 158, 11, 0.05)',
          borderWidth: 3,
          fill: false,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#f59e0b',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 5
        },
        {
          label: '📈 Gradiente Conjugado',
          data: errorsCG,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.05)',
          borderWidth: 3,
          fill: false,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#10b981',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          display: true,
          position: 'top',
          labels: {
            font: { size: 13, weight: 'bold' },
            padding: 15,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0,0,0,0.8)',
          padding: 10,
          titleFont: { size: 13, weight: 'bold' },
          bodyFont: { size: 12 }
        }
      },
      scales: {
        y: {
          type: 'logarithmic',
          title: {
            display: true,
            text: 'Error (escala logarítmica)',
            font: { size: 12, weight: 'bold' }
          },
          ticks: {
            font: { size: 11 }
          }
        },
        x: {
          title: {
            display: true,
            text: 'Iteración',
            font: { size: 12, weight: 'bold' }
          },
          ticks: {
            font: { size: 11 }
          }
        }
      }
    }
  });
  
  // Mostrar el contenedor del gráfico
  document.getElementById('comparisonChart').style.display = 'block';
  
  // Scroll a comparación
  document.getElementById('comparisonTable').scrollIntoView({ behavior: 'smooth' });
}

function loadExampleByType(type) {
  switch(type) {
    case 'simple':
      loadSimpleExample();
      break;
    case 'engineering':
      loadEngineeringExample();
      break;
    case 'circuit':
      loadCircuitExample();
      break;
    case 'illconditioned':
      loadIllConditionedExample();
      break;
  }
}

function loadSimpleExample() {
  document.getElementById('size').value = 2;
  document.getElementById('sizeRange').value = 2;
  generateMatrix();
  
  // Sistema simple: 2x + y = 5, x + 3y = 5
  document.getElementById('a-0-0').value = 2;
  document.getElementById('a-0-1').value = 1;
  document.getElementById('b-0').value = 5;
  
  document.getElementById('a-1-0').value = 1;
  document.getElementById('a-1-1').value = 3;
  document.getElementById('b-1').value = 5;
  
  document.getElementById('x0').value = '0,0';
  document.getElementById('method').value = 'GS';
  document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.method-btn[data-method="GS"]').classList.add('active');
  toggleOmega();
  showNotification('📖 Ejemplo simple cargado (Solución: x=[2, 1])', 'success');
}

function loadEngineeringExample() {
  document.getElementById('size').value = 3;
  document.getElementById('sizeRange').value = 3;
  generateMatrix();
  
  // Equilibrio de fuerzas en estructura 3×3
  document.getElementById('a-0-0').value = 4;
  document.getElementById('a-0-1').value = -1;
  document.getElementById('a-0-2').value = 0;
  document.getElementById('b-0').value = 10;
  
  document.getElementById('a-1-0').value = -1;
  document.getElementById('a-1-1').value = 4;
  document.getElementById('a-1-2').value = -1;
  document.getElementById('b-1').value = 0;
  
  document.getElementById('a-2-0').value = 0;
  document.getElementById('a-2-1').value = -1;
  document.getElementById('a-2-2').value = 4;
  document.getElementById('b-2').value = -10;
  
  document.getElementById('x0').value = '0,0,0';
  document.getElementById('method').value = 'SOR';
  document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.method-btn[data-method="SOR"]').classList.add('active');
  document.getElementById('omega').value = 1.25;
  document.getElementById('omegaRange').value = 1.25;
  toggleOmega();
  showNotification('🔧 Ejemplo de ingeniería cargado (Equilibrio de fuerzas)', 'success');
}

function loadCircuitExample() {
  document.getElementById('size').value = 4;
  document.getElementById('sizeRange').value = 4;
  generateMatrix();
  
  // Circuito RLC por Leyes de Kirchhoff
  document.getElementById('a-0-0').value = 10;
  document.getElementById('a-0-1').value = -5;
  document.getElementById('a-0-2').value = 0;
  document.getElementById('a-0-3').value = 0;
  document.getElementById('b-0').value = 12;
  
  document.getElementById('a-1-0').value = -5;
  document.getElementById('a-1-1').value = 15;
  document.getElementById('a-1-2').value = -5;
  document.getElementById('a-1-3').value = 0;
  document.getElementById('b-1').value = 0;
  
  document.getElementById('a-2-0').value = 0;
  document.getElementById('a-2-1').value = -5;
  document.getElementById('a-2-2').value = 12;
  document.getElementById('a-2-3').value = -3;
  document.getElementById('b-2').value = 0;
  
  document.getElementById('a-3-0').value = 0;
  document.getElementById('a-3-1').value = 0;
  document.getElementById('a-3-2').value = -3;
  document.getElementById('a-3-3').value = 8;
  document.getElementById('b-3').value = 6;
  
  document.getElementById('x0').value = '0,0,0,0';
  document.getElementById('method').value = 'CG';
  document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.method-btn[data-method="CG"]').classList.add('active');
  toggleOmega();
  showNotification('⚡ Ejemplo de circuito cargado (Leyes de Kirchhoff)', 'success');
}

function loadIllConditionedExample() {
  fillHilbertMatrix();
  document.getElementById('method').value = 'CG';
  document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.method-btn[data-method="CG"]').classList.add('active');
  document.getElementById('tol').value = '0.001';
  document.getElementById('maxIter').value = '100';
  toggleOmega();
  showNotification('⚠️ Sistema mal acondicionado cargado (Matriz de Hilbert)', 'info');
}

// Load theme on startup
window.addEventListener('load', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }
  generateMatrix();
  toggleOmega();
});