document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. BENTO GRID GLOWING HOVER INTERACTIONS
     ========================================== */
  const bentoItems = document.querySelectorAll('.bento-item');
  bentoItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      item.style.setProperty('--x', `${x}px`);
      item.style.setProperty('--y', `${y}px`);
    });
  });

  /* ==========================================
     2. WORKFLOW BUILDER PLAYGROUND
     ========================================== */
  const btnTrigger = document.getElementById('btn-trigger-flow');
  const engineLogs = document.getElementById('engine-logs');
  const flowPulse = document.getElementById('flow-pulse');
  
  const nodeWebhook = document.getElementById('node-webhook');
  const nodeAI = document.getElementById('node-ai');
  const nodeStripe = document.getElementById('node-stripe');
  const nodeSlack = document.getElementById('node-slack');
  
  const chkLlmCache = document.getElementById('chk-llm-cache');
  const chkRetry = document.getElementById('chk-retry');
  const chkSecurity = document.getElementById('chk-deep-security');
  
  const statLatency = document.getElementById('stat-latency');
  const statSecurity = document.getElementById('stat-security');
  
  let isFlowRunning = false;

  // Configuration updates live metrics
  function updateConfigMetrics() {
    let latency = 140; // baseline
    if (!chkLlmCache.checked) latency += 240; // LLM cache miss latency
    if (chkRetry.checked) latency += 85;      // overhead
    if (chkSecurity.checked) {
      latency += 40;
      statSecurity.textContent = 'High-Audit';
      statSecurity.style.color = 'var(--color-success)';
    } else {
      statSecurity.textContent = 'Standard';
      statSecurity.style.color = 'var(--color-pink)';
    }
    statLatency.textContent = `${latency}ms`;
  }

  [chkLlmCache, chkRetry, chkSecurity].forEach(chk => {
    chk.addEventListener('change', updateConfigMetrics);
  });

  // Run Flow Simulation
  btnTrigger.addEventListener('click', () => {
    if (isFlowRunning) return;
    isFlowRunning = true;
    btnTrigger.disabled = true;
    btnTrigger.style.opacity = '0.6';
    
    // Reset visual nodes state
    const nodes = [nodeWebhook, nodeAI, nodeStripe, nodeSlack];
    nodes.forEach(node => {
      node.className = 'wf-node';
    });
    
    flowPulse.classList.remove('animating');
    // Force DOM reflow to re-trigger pulse
    void flowPulse.offsetWidth;
    flowPulse.classList.add('animating');

    // Run Sequential logs
    engineLogs.textContent = 'Orchestrating... Initiating pipeline triggers.';
    engineLogs.className = 'control-logs processing';

    // Step 1: Webhook Node
    setTimeout(() => {
      nodeWebhook.classList.add('active');
      engineLogs.textContent = 'Incoming: Webhook payload received from source Stripe IP /v1/payments.';
    }, 100);

    // Step 2: AI Parser Node
    const cacheDelay = chkLlmCache.checked ? 1000 : 1800;
    setTimeout(() => {
      nodeWebhook.classList.remove('active');
      nodeWebhook.classList.add('success');
      nodeAI.classList.add('active');
      
      if (chkLlmCache.checked) {
        engineLogs.textContent = 'Processing: AI Risk analysis returned CACHED query response (Score: 0.02 - Low Risk).';
      } else {
        engineLogs.textContent = 'Processing: Prompting LLM Agent Cluster. Cold launch complete (Score: 0.02 - Low Risk).';
      }
    }, 1000);

    // Step 3: Stripe Node
    setTimeout(() => {
      nodeAI.classList.remove('active');
      nodeAI.classList.add('success');
      nodeStripe.classList.add('active');
      
      if (chkSecurity.checked) {
        engineLogs.textContent = 'Database check: High-Audit integrity vault key validated. Account balance lookup passed.';
      } else {
        engineLogs.textContent = 'Database check: Stripe lookup complete. Charged: $49.00 USD.';
      }
    }, cacheDelay + 1000);

    // Step 4: Slack Node
    setTimeout(() => {
      nodeStripe.classList.remove('active');
      nodeStripe.classList.add('success');
      nodeSlack.classList.add('active');
      engineLogs.textContent = 'Notifying: Dispatched Slack payload to Channel #security-alerts successfully.';
    }, cacheDelay + 2200);

    // Finalize
    setTimeout(() => {
      nodeSlack.classList.remove('active');
      nodeSlack.classList.add('success');
      engineLogs.textContent = 'Success: Workflow finished. Pipelines returned Status code 200.';
      engineLogs.className = 'control-logs done';
      
      btnTrigger.disabled = false;
      btnTrigger.style.opacity = '1';
      isFlowRunning = false;
    }, cacheDelay + 3200);
  });

  /* ==========================================
     3. INTERACTIVE TERMINAL PLAYGROUND
     ========================================== */
  const termInput = document.getElementById('term-input');
  const termOutput = document.getElementById('term-output');
  const termSuggestBtns = document.querySelectorAll('.term-suggest');

  // Command logic mapping
  const runCommand = (commandText) => {
    const trimmed = commandText.trim().toLowerCase();
    
    // Add command input row to terminal history
    const commandRow = document.createElement('div');
    commandRow.className = 'term-row';
    commandRow.innerHTML = `<span class="term-prompt">orbit ~ %</span> <span class="term-cmd">${commandText}</span>`;
    
    // Insert before the input field container
    termOutput.insertBefore(commandRow, termOutput.lastElementChild);
    
    // Output placeholder
    let result = '';
    
    if (trimmed === 'help') {
      result = `
<span class="term-out">Available Orbit CLI utilities:</span>
&nbsp;&nbsp;<span class="term-prompt">orbit deploy</span>&nbsp;&nbsp;<span class="term-out">Build and deploy local workflow.yaml</span>
&nbsp;&nbsp;<span class="term-prompt">orbit status</span>&nbsp;&nbsp;<span class="term-out">Check current serverless clusters health</span>
&nbsp;&nbsp;<span class="term-prompt">orbit logs</span>&nbsp;&nbsp;&nbsp;&nbsp;<span class="term-out">Read incoming live flow traffic logs</span>
&nbsp;&nbsp;<span class="term-prompt">clear</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="term-out">Clear CLI console history</span>
      `;
    } else if (trimmed === 'orbit deploy') {
      result = `
<span class="term-out">Parsing directory structure... found [workflow.yaml]</span>
<span class="term-out">Compressing local nodes... (Webhook, AI Analyzer, Stripe, Slack)</span>
<span class="term-out">Verifying vault API access keys... Secure.</span>
<span class="term-prompt">Deploying cluster serverless instances...</span>
<span style="color:var(--color-success)">✔ Pipeline deploy completed successfully!</span>
<span style="color:var(--color-secondary)">Endpoint: https://api.orbitflow.sh/v1/trigger-cf8832a</span>
      `;
    } else if (trimmed === 'orbit status') {
      result = `
<span class="term-out">Cluster Target: Production-AWS-us-east-1</span>
<span class="term-out">Active Triggers: 4 workflows live</span>
<span class="term-out">Monthly Active Volume: 10,250 runs</span>
<span style="color:var(--color-success)">System Health: 100% Operational / No errors</span>
      `;
    } else if (trimmed === 'orbit logs') {
      result = `
<span style="color:var(--color-secondary)">[17:54:12] Hook Triggered -> GET /v1/payments (200 OK)</span>
<span class="term-out">[17:54:12] Processing AI analysis...</span>
<span class="term-out">[17:54:13] Database secure lookups done in 45ms.</span>
<span style="color:var(--color-success)">[17:54:14] Slack Alert Dispatched successfully.</span>
      `;
    } else if (trimmed === 'clear') {
      // Remove all elements except input-line
      while (termOutput.children.length > 1) {
        termOutput.removeChild(termOutput.firstChild);
      }
      return;
    } else {
      result = `<span style="color:var(--color-danger)">orbit: command not found: ${commandText}</span>`;
    }
    
    const responseRow = document.createElement('div');
    responseRow.className = 'term-row';
    responseRow.innerHTML = result;
    termOutput.insertBefore(responseRow, termOutput.lastElementChild);
    
    // Auto scroll bottom
    termOutput.scrollTop = termOutput.scrollHeight;
  };

  // Keyboard Trigger
  termInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const val = termInput.value;
      if (val) {
        runCommand(val);
        termInput.value = '';
      }
    }
  });

  // Suggest Buttons click triggers command faking
  termSuggestBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const command = btn.getAttribute('data-cmd');
      if (command === 'help') {
        runCommand('help');
      } else if (command === 'deploy') {
        runCommand('orbit deploy');
      } else if (command === 'status') {
        runCommand('orbit status');
      } else if (command === 'logs') {
        runCommand('orbit logs');
      }
    });
  });

  /* ==========================================
     4. PRICING CALCULATOR LOGIC
     ========================================== */
  const priceSlider = document.getElementById('price-slider');
  const calcVolumeDisplay = document.getElementById('calc-volume-display');
  const growthPriceDisplay = document.getElementById('growth-price-display');
  const growthRunsDisplay = document.getElementById('growth-runs-display');

  const updatePricing = () => {
    const rawVal = parseInt(priceSlider.value, 10);
    
    // Format slider numbers nicely with comma delimiters
    const formattedRuns = rawVal.toLocaleString();
    calcVolumeDisplay.textContent = `${formattedRuns} runs`;
    
    // Dynamic Growth Pricing logic
    // baseline is $29/mo for up to 10k runs, then increases linearly at a discounted bulk volume
    let price = 29;
    if (rawVal > 10000) {
      price += Math.round((rawVal - 10000) * 0.0009); // highly discounted bulk incremental scaling
    }
    
    growthPriceDisplay.innerHTML = `$${price}<span>/ month</span>`;
    growthRunsDisplay.textContent = `Up to ${formattedRuns} monthly runs`;
  };

  priceSlider.addEventListener('input', updatePricing);
  // Initial fire on load
  updatePricing();

  /* ==========================================
     5. FAQ ACCORDION TRANSITIONS
     ========================================== */
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('active');
      
      // Close other accordion blocks to keep layout neat
      document.querySelectorAll('.faq-item').forEach(f => {
        f.classList.remove('active');
      });
      
      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  /* ==========================================
     6. ACTIVE STATE METRICS BOOTSTRAPPING
     ========================================== */
  updateConfigMetrics();

});
