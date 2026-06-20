document.addEventListener('DOMContentLoaded', () => {
  // --- Sidebar & Mobile Menu Logic ---
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const sidebar = document.getElementById('sidebar');
  
  hamburgerBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // --- SPA Navigation Logic ---
  const navLinks = document.querySelectorAll('.nav-link');
  const viewSections = document.querySelectorAll('.view-section');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      viewSections.forEach(section => {
        section.style.display = 'none';
        section.classList.remove('active');
      });

      const targetId = link.getAttribute('data-target');
      if (targetId) {
        const targetView = document.getElementById(targetId);
        if (targetView) {
          targetView.style.display = 'block';
          targetView.classList.add('active');

          if (targetId === 'view-analytics') {
            setTimeout(() => {
              if (typeof trendChart !== 'undefined') trendChart.resize();
              if (typeof analyticsSpendingChart !== 'undefined') analyticsSpendingChart.resize();
            }, 10);
          }
        }
      }
      
      if (window.innerWidth < 768) {
        sidebar.classList.remove('open');
      }
    });
  });

  // --- Theme Toggle Logic ---
  const themeToggle = document.getElementById('theme-toggle');
  let isDarkMode = false; // Default is Brutalist Bright Mode
  let currentAccent = '#1FF1A9'; // Default dark mode accent
  
  // Initialize Default Bright Mode
  document.documentElement.setAttribute('data-theme', 'light');
  if(themeToggle) themeToggle.innerHTML = '<span class="material-icons-round">dark_mode</span>';

  if(themeToggle) {
    themeToggle.addEventListener('click', () => {
      isDarkMode = !isDarkMode;
      if (isDarkMode) {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.innerHTML = '<span class="material-icons-round">light_mode</span>';
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.innerHTML = '<span class="material-icons-round">dark_mode</span>';
      }
      updateChartTheme();
    });
  }

  // --- Color Picker Logic ---
  const swatches = document.querySelectorAll('.color-swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', (e) => {
      // Remove active from all
      swatches.forEach(s => s.classList.remove('active'));
      // Add active to clicked
      const target = e.target;
      target.classList.add('active');
      
      currentAccent = target.getAttribute('data-color');
      
      // Update root css variable
      document.documentElement.style.setProperty('--primary-color', currentAccent);
      
      // Compute RGB for hover/backgrounds
      let hex = currentAccent.replace('#', '');
      let r = parseInt(hex.substring(0,2), 16);
      let g = parseInt(hex.substring(2,4), 16);
      let b = parseInt(hex.substring(4,6), 16);
      
      document.documentElement.style.setProperty('--primary-hover', currentAccent);
      
      updateChartTheme();
    });
  });

  // --- Modal Logic (Moved to top for safety) ---
  const modal = document.getElementById('add-transaction-modal');
  const btnAdd = document.getElementById('btn-add-transaction');
  const btnClose = document.getElementById('close-modal-btn');
  const form = document.getElementById('add-transaction-form');

  const cardModal = document.getElementById('add-card-modal');
  const btnAddCard = document.getElementById('btn-add-card');
  const btnCloseCard = document.getElementById('close-card-modal-btn');
  const formCard = document.getElementById('add-card-form');

  const goalModal = document.getElementById('add-goal-modal');
  const btnCreateGoal = document.getElementById('btn-create-goal');
  const btnCloseGoal = document.getElementById('close-goal-modal-btn');
  const formGoal = document.getElementById('add-goal-form');

  const fundsModal = document.getElementById('add-funds-modal');
  const btnCloseFunds = document.getElementById('close-funds-modal-btn');
  const formFunds = document.getElementById('add-funds-form');

  const billModal = document.getElementById('add-bill-modal');
  const btnAddBill = document.getElementById('btn-add-bill');
  const btnCloseBill = document.getElementById('close-bill-modal-btn');
  const formBill = document.getElementById('add-bill-form');

  if(btnAdd && modal) {
    btnAdd.addEventListener('click', () => {
      modal.classList.add('active');
    });
  }
  if(btnClose && modal) {
    btnClose.addEventListener('click', () => modal.classList.remove('active'));
  }
  if(modal) {
    modal.addEventListener('click', (e) => {
      if(e.target === modal) modal.classList.remove('active');
    });
  }

  if(btnAddCard && cardModal) {
    btnAddCard.addEventListener('click', () => {
      cardModal.classList.add('active');
    });
  }
  if(btnCloseCard && cardModal) {
    btnCloseCard.addEventListener('click', () => cardModal.classList.remove('active'));
  }
  if(cardModal) {
    cardModal.addEventListener('click', (e) => {
      if(e.target === cardModal) cardModal.classList.remove('active');
    });
  }

  if(btnCreateGoal && goalModal) {
    btnCreateGoal.addEventListener('click', () => goalModal.classList.add('active'));
  }
  if(btnCloseGoal && goalModal) {
    btnCloseGoal.addEventListener('click', () => goalModal.classList.remove('active'));
  }
  if(goalModal) {
    goalModal.addEventListener('click', (e) => {
      if(e.target === goalModal) goalModal.classList.remove('active');
    });
  }

  if(btnCloseFunds && fundsModal) {
    btnCloseFunds.addEventListener('click', () => fundsModal.classList.remove('active'));
  }
  if(fundsModal) {
    fundsModal.addEventListener('click', (e) => {
      if(e.target === fundsModal) fundsModal.classList.remove('active');
    });
  }

  if(btnAddBill && billModal) {
    btnAddBill.addEventListener('click', () => billModal.classList.add('active'));
  }
  if(btnCloseBill && billModal) {
    btnCloseBill.addEventListener('click', () => billModal.classList.remove('active'));
  }
  if(billModal) {
    billModal.addEventListener('click', (e) => {
      if(e.target === billModal) billModal.classList.remove('active');
    });
  }

  // --- Auth Logic ---
  const authScreen = document.getElementById('auth-screen');
  const mainApp = document.getElementById('main-app');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const showSignup = document.getElementById('show-signup');
  const showLogin = document.getElementById('show-login');
  const loginError = document.getElementById('login-error');
  const headerUserName = document.getElementById('header-user-name');
  
  const resetForm = document.getElementById('reset-form');
  const showReset = document.getElementById('show-reset');
  const showLoginFromReset = document.getElementById('show-login-from-reset');
  const resetError = document.getElementById('reset-error');
  const btnLogout = document.getElementById('btn-logout');

  let currentUser = null;

  if (showSignup) showSignup.addEventListener('click', (e) => { e.preventDefault(); loginForm.style.display = 'none'; resetForm.style.display = 'none'; signupForm.style.display = 'block'; });
  if (showLogin) showLogin.addEventListener('click', (e) => { e.preventDefault(); signupForm.style.display = 'none'; resetForm.style.display = 'none'; loginForm.style.display = 'block'; });
  if (showReset) showReset.addEventListener('click', (e) => { e.preventDefault(); loginForm.style.display = 'none'; signupForm.style.display = 'none'; resetForm.style.display = 'block'; });
  if (showLoginFromReset) showLoginFromReset.addEventListener('click', (e) => { e.preventDefault(); resetForm.style.display = 'none'; loginForm.style.display = 'block'; });

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;

      let users = JSON.parse(localStorage.getItem('financeUsers')) || {};
      if (users[email]) {
        alert("Account already exists with this email.");
        return;
      }
      
      users[email] = { name, password, currency: '₹' };
      localStorage.setItem('financeUsers', JSON.stringify(users));
      
      loginUser(email, name, '₹');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      
      let users = JSON.parse(localStorage.getItem('financeUsers')) || {};
      if (users[email] && users[email].password === password) {
        if(loginError) loginError.style.display = 'none';
        loginUser(email, users[email].name, users[email].currency || '₹');
      } else {
        if(loginError) loginError.style.display = 'block';
      }
    });
  }

  if (resetForm) {
    resetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('reset-email').value;
      const newPassword = document.getElementById('reset-password').value;
      
      let users = JSON.parse(localStorage.getItem('financeUsers')) || {};
      if (users[email]) {
        if(resetError) resetError.style.display = 'none';
        users[email].password = newPassword;
        localStorage.setItem('financeUsers', JSON.stringify(users));
        
        alert('Password reset successfully! You can now log in.');
        resetForm.reset();
        resetForm.style.display = 'none';
        loginForm.style.display = 'block';
      } else {
        if(resetError) resetError.style.display = 'block';
      }
    });
  }

  function loginUser(email, name, currency = '₹') {
    currentUser = { email, name, currency };
    localStorage.setItem('financeCurrentUser', JSON.stringify(currentUser));
    
    if(authScreen) authScreen.style.display = 'none';
    if(mainApp) mainApp.style.display = 'block';
    if(headerUserName) headerUserName.textContent = name;
    
    loadState();
    updateUI();
  }

  // --- Settings Modal Logic ---
  const settingsModal = document.getElementById('settings-modal');
  const btnSettings = document.getElementById('btn-settings');
  const btnCloseSettings = document.getElementById('close-settings-modal-btn');
  const formSettings = document.getElementById('settings-form');
  const btnWipeData = document.getElementById('btn-wipe-data');
  const btnSettingsLogout = document.getElementById('btn-settings-logout');

  if(btnSettings && settingsModal) {
    btnSettings.addEventListener('click', () => {
      if (currentUser) {
         document.getElementById('settings-name').value = currentUser.name;
         document.getElementById('settings-currency').value = currentUser.currency || '₹';
         document.getElementById('settings-password').value = '';
      }
      settingsModal.classList.add('active');
    });
  }
  if(btnCloseSettings && settingsModal) {
    btnCloseSettings.addEventListener('click', () => settingsModal.classList.remove('active'));
  }
  if(settingsModal) {
    settingsModal.addEventListener('click', (e) => {
      if(e.target === settingsModal) settingsModal.classList.remove('active');
    });
  }

  if (formSettings) {
    formSettings.addEventListener('submit', (e) => {
      e.preventDefault();
      const newName = document.getElementById('settings-name').value;
      const newPassword = document.getElementById('settings-password').value;
      const newCurrency = document.getElementById('settings-currency').value;
      
      const oldCurrency = currentUser.currency || '₹';

      let users = JSON.parse(localStorage.getItem('financeUsers')) || {};
      if (users[currentUser.email]) {
        users[currentUser.email].name = newName;
        users[currentUser.email].currency = newCurrency;
        if (newPassword) {
           users[currentUser.email].password = newPassword;
        }
        localStorage.setItem('financeUsers', JSON.stringify(users));
      }
      
      // Perform Currency Conversion if changed
      if (oldCurrency !== newCurrency) {
         const exchangeRates = { '₹': 1, '$': 80, '€': 90, '£': 100 };
         const rateToINR = exchangeRates[oldCurrency] || 1;
         const rateFromINR = exchangeRates[newCurrency] || 1;
         const conversionFactor = rateToINR / rateFromINR;

         if (appState.transactions) appState.transactions.forEach(tx => tx.amount *= conversionFactor);
         if (appState.goals) appState.goals.forEach(g => { g.target *= conversionFactor; g.saved *= conversionFactor; });
         if (appState.bills) appState.bills.forEach(b => b.amount *= conversionFactor);
         
         saveState();
      }
      
      loginUser(currentUser.email, newName, newCurrency);
      settingsModal.classList.remove('active');
    });
  }

  if (btnWipeData) {
    btnWipeData.addEventListener('click', () => {
      if (confirm('WARNING: This will permanently delete all your transactions, goals, and cards. Are you sure you want to start fresh?')) {
        appState = JSON.parse(JSON.stringify(defaultState));
        saveState();
        updateUI();
        settingsModal.classList.remove('active');
      }
    });
  }

  if (btnSettingsLogout) {
    btnSettingsLogout.addEventListener('click', () => {
      currentUser = null;
      localStorage.removeItem('financeCurrentUser');
      if(mainApp) mainApp.style.display = 'none';
      if(authScreen) authScreen.style.display = 'flex';
      if(loginForm) {
        loginForm.reset();
        loginForm.style.display = 'block';
      }
      if(signupForm) {
        signupForm.reset();
        signupForm.style.display = 'none';
      }
      settingsModal.classList.remove('active');
    });
  }

  // --- State Management ---
  const defaultState = {
    transactions: [],
    cards: [],
    goals: [],
    bills: [],
    balance: 0,
    income: 0,
    expense: 0,
    savings: 0 
  };

  let appState = JSON.parse(JSON.stringify(defaultState));

  function loadState() {
    if (!currentUser) return;
    const saved = localStorage.getItem('financeAppState_' + currentUser.email);
    if (saved) {
      try {
        appState = JSON.parse(saved);
      } catch (e) {
        appState = JSON.parse(JSON.stringify(defaultState));
      }
    } else {
      if (currentUser.email === 'kavya@test.com' || currentUser.name.toLowerCase() === 'kavya') {
         const oldSaved = localStorage.getItem('financeAppState');
         if (oldSaved) {
            appState = JSON.parse(oldSaved);
            saveState();
            return;
         }
      }
      appState = JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    if (!currentUser) return;
    localStorage.setItem('financeAppState_' + currentUser.email, JSON.stringify(appState));
  }

  function formatCurrency(amount) {
    const symbol = currentUser ? (currentUser.currency || '₹') : '₹';
    let formatted = amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    if (symbol === '₹') {
      formatted = amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    return symbol + formatted;
  }

  function getCategoryConfig(category) {
    const map = {
      'Income': { color: '#10B981', icon: 'payments' },
      'Housing': { color: '#4F46E5', icon: 'home' },
      'Food': { color: '#8B5CF6', icon: 'shopping_cart' },
      'Transport': { color: '#3B82F6', icon: 'directions_car' },
      'Utilities': { color: '#F59E0B', icon: 'bolt' },
      'Entertainment': { color: '#EC4899', icon: 'movie' },
      'Health': { color: '#EC4899', icon: 'fitness_center' },
      'Other': { color: '#6B7280', icon: 'category' },
    };
    return map[category] || map['Other'];
  }

  // --- Chart.js Initialization ---
  const getCssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  const incomeCtx = document.getElementById('incomeChart').getContext('2d');
  const incomeChart = new Chart(incomeCtx, {
    type: 'bar',
    data: {
      labels: ['Current'],
      datasets: [
        { label: 'Income', data: [0], backgroundColor: '#1FF1A9', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { x: { grid: { display: false } }, y: { beginAtZero: true } },
      plugins: { legend: { position: 'top', align: 'end' } }
    }
  });

  const spendingCtx = document.getElementById('spendingChart').getContext('2d');
  const spendingChart = new Chart(spendingCtx, {
    type: 'doughnut',
    data: { labels: ['No Data'], datasets: [{ data: [1], backgroundColor: ['#E5E7EB'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: '75%', plugins: { legend: { position: 'right' } } }
  });

  const analyticsCtx = document.getElementById('analyticsSpendingChart').getContext('2d');
  const analyticsSpendingChart = new Chart(analyticsCtx, {
    type: 'doughnut', 
    data: { labels: ['No Data'], datasets: [{ data: [1], backgroundColor: ['#E5E7EB'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: '75%', plugins: { legend: { position: 'right' } } }
  });

  const trendCtx = document.getElementById('trendChart').getContext('2d');
  const trendChart = new Chart(trendCtx, {
    type: 'line',
    data: {
      labels: ['Current'],
      datasets: [
        { label: 'Total Income', data: [0], borderColor: '#1FF1A9', backgroundColor: 'rgba(31, 241, 169, 0.1)', fill: true, tension: 0.4 },
        { label: 'Total Expense', data: [0], borderColor: '#EF4444', backgroundColor: 'rgba(239, 68, 68, 0.1)', fill: true, tension: 0.4 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { x: { grid: { display: false } }, y: { beginAtZero: true } } }
  });

  let chartsArray = [incomeChart, spendingChart, analyticsSpendingChart, trendChart];

  function updateChartTheme() {
    const textColor = getCssVar('--text-secondary') || '#6B7280';
    const gridColor = getCssVar('--border-color') || '#E5E7EB';
    
    // In light mode it's black, in dark mode it uses the chosen accent
    const primaryColor = isDarkMode ? currentAccent : '#000000';
    
    // Parse the color to add opacity
    let hex = primaryColor.replace('#', '');
    let r = parseInt(hex.substring(0,2), 16) || 0;
    let g = parseInt(hex.substring(2,4), 16) || 0;
    let b = parseInt(hex.substring(4,6), 16) || 0;
    const primaryBg = `rgba(${r}, ${g}, ${b}, 0.1)`;

    if (incomeChart && incomeChart.data.datasets[0]) {
      incomeChart.data.datasets[0].backgroundColor = primaryColor;
    }

    if (trendChart && trendChart.data.datasets[0]) {
      trendChart.data.datasets[0].borderColor = primaryColor;
      trendChart.data.datasets[0].backgroundColor = primaryBg;
    }
    
    chartsArray.forEach(chart => {
      if (chart.options && chart.options.plugins && chart.options.plugins.legend && chart.options.plugins.legend.labels) {
        chart.options.plugins.legend.labels.color = textColor;
      }
      if (chart.options && chart.options.scales) {
        if (chart.options.scales.x) {
          if (!chart.options.scales.x.ticks) chart.options.scales.x.ticks = {};
          chart.options.scales.x.ticks.color = textColor;
          if (chart.options.scales.x.grid) chart.options.scales.x.grid.color = gridColor;
        }
        if (chart.options.scales.y) {
          if (!chart.options.scales.y.ticks) chart.options.scales.y.ticks = {};
          chart.options.scales.y.ticks.color = textColor;
          if (chart.options.scales.y.grid) chart.options.scales.y.grid.color = gridColor;
        }
      }
      chart.update();
    });
  }

  // --- UI Update Logic ---
  function updateUI() {
    let income = 0;
    let expense = 0;
    
    appState.transactions.forEach(tx => {
      if (tx.type === 'income') income += tx.amount;
      if (tx.type === 'expense') expense += tx.amount;
    });

    appState.income = income;
    appState.expense = expense;
    appState.balance = income - expense;
    
    // Calculate total savings from goals
    let totalSavings = 0;
    if (appState.goals) {
      appState.goals.forEach(goal => {
        totalSavings += (goal.saved || 0);
      });
    }
    appState.savings = totalSavings;

    document.getElementById('metric-balance').textContent = formatCurrency(appState.balance);
    document.getElementById('metric-income').textContent = formatCurrency(appState.income);
    document.getElementById('metric-expense').textContent = formatCurrency(appState.expense);
    document.getElementById('metric-savings').textContent = formatCurrency(appState.savings);

    const tbody = document.getElementById('transactions-body');
    const fullTbody = document.getElementById('full-transactions-body');
    if(tbody) tbody.innerHTML = '';
    if(fullTbody) fullTbody.innerHTML = '';

    const sortedTx = [...appState.transactions].reverse();

    sortedTx.forEach((tx, index) => {
      const isIncome = tx.type === 'income';
      const amountFormatted = `${isIncome ? '+' : '-'}₹${tx.amount.toFixed(2)}`;
      const amountColor = isIncome ? 'var(--success-color)' : 'var(--text-primary)';
      const config = getCategoryConfig(tx.category);

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="tx-info">
            <div class="tx-icon" style="background-color: ${config.color}">
              <span class="material-icons-round" style="font-size: 20px;">${config.icon}</span>
            </div>
            <div>
              <div class="tx-title">${tx.title}</div>
              <div class="tx-date hide-on-desktop" style="display: none;">${tx.date}</div>
            </div>
          </div>
        </td>
        <td class="hide-on-mobile"><span style="background: var(--bg-app); padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: var(--weight-medium); color: var(--text-secondary);">${tx.category}</span></td>
        <td><span class="tx-date">${tx.date}</span></td>
        <td style="text-align: right; font-weight: var(--weight-medium); color: ${amountColor}">${amountFormatted}</td>
      `;
      if (index < 5 && tbody) tbody.appendChild(tr);

      if (fullTbody) {
        const fullTr = document.createElement('tr');
        const statusHtml = `<span style="background: ${isIncome ? 'rgba(16, 185, 129, 0.1)' : 'rgba(107, 114, 128, 0.1)'}; color: ${isIncome ? 'var(--success-color)' : 'var(--text-secondary)'}; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: var(--weight-medium);">Completed</span>`;
        fullTr.innerHTML = `
          <td><span class="tx-date">${tx.date}</span></td>
          <td>
            <div class="tx-info">
              <div class="tx-icon" style="background-color: ${config.color}; width: 32px; height: 32px;">
                <span class="material-icons-round" style="font-size: 16px;">${config.icon}</span>
              </div>
              <div class="tx-title">${tx.title}</div>
            </div>
          </td>
          <td><span style="color: var(--text-secondary); font-size: 13px;">${tx.category}</span></td>
          <td>${statusHtml}</td>
          <td style="text-align: right; font-weight: var(--weight-medium); color: ${amountColor}">${amountFormatted}</td>
        `;
        fullTbody.appendChild(fullTr);
      }
    });

    // Analytics: Update Trend Chart (6 Months)
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const last6Months = [];
    const monthData = {};
    for (let i = 5; i >= 0; i--) {
      let d = new Date();
      d.setMonth(d.getMonth() - i);
      const label = monthNames[d.getMonth()] + ' ' + d.getFullYear();
      last6Months.push(label);
      monthData[label] = { income: 0, expense: 0 };
    }

    let largestTx = null;
    let largestAmount = -1;

    appState.transactions.forEach(tx => {
      // For Trend Chart
      const txDate = new Date(tx.date);
      if (!isNaN(txDate)) {
        const txLabel = monthNames[txDate.getMonth()] + ' ' + txDate.getFullYear();
        if (monthData[txLabel]) {
          if (tx.type === 'income') monthData[txLabel].income += tx.amount;
          if (tx.type === 'expense') monthData[txLabel].expense += tx.amount;
        }
      }
      // For Reports: Largest Transaction
      if (tx.amount > largestAmount) {
        largestAmount = tx.amount;
        largestTx = tx;
      }
    });

    // Update Dashboard Income Chart
    incomeChart.data.datasets[0].data = [appState.income];
    incomeChart.update();

    trendChart.data.labels = last6Months;
    trendChart.data.datasets[0].data = last6Months.map(m => monthData[m].income);
    trendChart.data.datasets[1].data = last6Months.map(m => monthData[m].expense);
    trendChart.update();

    let categoryTotals = {};
    appState.transactions.filter(t => t.type === 'expense').forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });
    
    const labels = Object.keys(categoryTotals);
    const data = Object.values(categoryTotals);
    const bgColors = labels.map(l => getCategoryConfig(l).color);

    if (labels.length === 0) {
      spendingChart.data.labels = ['No Expenses'];
      spendingChart.data.datasets[0].data = [1];
      spendingChart.data.datasets[0].backgroundColor = ['#E5E7EB'];
      
      analyticsSpendingChart.data.labels = ['No Expenses'];
      analyticsSpendingChart.data.datasets[0].data = [1];
      analyticsSpendingChart.data.datasets[0].backgroundColor = ['#E5E7EB'];
    } else {
      spendingChart.data.labels = labels;
      spendingChart.data.datasets[0].data = data;
      spendingChart.data.datasets[0].backgroundColor = bgColors;
      
      analyticsSpendingChart.data.labels = labels;
      analyticsSpendingChart.data.datasets[0].data = data;
      analyticsSpendingChart.data.datasets[0].backgroundColor = bgColors;
    }
    spendingChart.update();
    analyticsSpendingChart.update();

    // Reports: Update UI
    const reportMonthTitle = document.getElementById('report-month-title');
    const reportTopCategory = document.getElementById('report-top-category');
    const reportLargestTx = document.getElementById('report-largest-tx');

    if (reportMonthTitle) {
      reportMonthTitle.textContent = monthNames[new Date().getMonth()] + ' ' + new Date().getFullYear() + ' Summary';
    }

    if (reportTopCategory) {
      let topCat = null;
      let topCatAmount = -1;
      for (const cat in categoryTotals) {
        if (categoryTotals[cat] > topCatAmount) {
          topCatAmount = categoryTotals[cat];
          topCat = cat;
        }
      }
      if (topCat) {
        const conf = getCategoryConfig(topCat);
        reportTopCategory.innerHTML = `<span class="material-icons-round" style="font-size: 16px; vertical-align: middle; color: ${conf.color};">${conf.icon}</span> ${topCat} (${formatCurrency(topCatAmount)})`;
        reportTopCategory.style.color = 'var(--text-primary)';
      } else {
        reportTopCategory.textContent = 'No expenses logged';
      }
    }

    if (reportLargestTx) {
      if (largestTx) {
        const conf = getCategoryConfig(largestTx.category);
        const sign = largestTx.type === 'income' ? '+' : '-';
        const color = largestTx.type === 'income' ? 'var(--success-color)' : 'var(--text-primary)';
        reportLargestTx.innerHTML = `<span class="material-icons-round" style="font-size: 16px; vertical-align: middle; color: ${conf.color};">${conf.icon}</span> ${largestTx.title} (<span style="color: ${color}">${sign}${formatCurrency(largestTx.amount)}</span>)`;
        reportLargestTx.style.color = 'var(--text-primary)';
      } else {
        reportLargestTx.textContent = 'No transactions yet';
      }
    }

    renderCards();
    renderGoals();
    renderBills();
  }

  window.payBill = function(index) {
    if (!appState.bills || !appState.bills[index]) return;
    const bill = appState.bills[index];
    const currentMonthStr = new Date().getFullYear() + '-' + new Date().getMonth();
    
    // Create new transaction
    const newTx = {
      type: 'expense',
      amount: bill.amount,
      category: bill.category,
      title: 'Bill: ' + bill.name,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    appState.transactions.push(newTx);
    
    // Mark as paid
    bill.lastPaidMonth = currentMonthStr;
    saveState();
    updateUI();
  };

  function renderBills() {
    const container = document.getElementById('bills-container');
    if (!container) return;
    container.innerHTML = '';

    if (!appState.bills || appState.bills.length === 0) {
      container.innerHTML = '<div style="color: var(--text-secondary); text-align: center; padding: 20px;">No upcoming bills. Click "Add" to set one up!</div>';
      return;
    }

    const currentMonthStr = new Date().getFullYear() + '-' + new Date().getMonth();

    appState.bills.forEach((bill, index) => {
      const isPaid = bill.lastPaidMonth === currentMonthStr;
      const config = getCategoryConfig(bill.category);
      
      const billHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid var(--border-color); border-radius: 8px; background: var(--bg-app); opacity: ${isPaid ? '0.6' : '1'};">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: ${config.color}; display: flex; align-items: center; justify-content: center; color: white;">
              <span class="material-icons-round" style="font-size: 20px;">${config.icon}</span>
            </div>
            <div>
              <div style="font-weight: var(--weight-medium); text-decoration: ${isPaid ? 'line-through' : 'none'};">${bill.name}</div>
              <div style="font-size: 12px; color: var(--text-secondary);">Due on the ${bill.day}${getOrdinalSuffix(bill.day)}</div>
            </div>
          </div>
          <div style="text-align: right;">
            <div style="font-weight: var(--weight-bold); margin-bottom: 4px;">${formatCurrency(bill.amount)}</div>
            ${isPaid 
              ? '<span style="font-size: 12px; color: var(--success-color); font-weight: var(--weight-medium);"><span class="material-icons-round" style="font-size: 14px; vertical-align: middle;">check_circle</span> Paid</span>'
              : `<button class="btn-primary hover-scale" style="width: auto; padding: 4px 12px; font-size: 12px;" onclick="payBill(${index})">Pay</button>`
            }
          </div>
        </div>
      `;
      container.innerHTML += billHTML;
    });
  }

  function getOrdinalSuffix(i) {
    let j = i % 10, k = i % 100;
    if (j == 1 && k != 11) return "st";
    if (j == 2 && k != 12) return "nd";
    if (j == 3 && k != 13) return "rd";
    return "th";
  }

  window.toggleCardDetails = function(index) {
    const cardEl = document.getElementById('card-details-' + index);
    if(cardEl.style.display === 'none' || cardEl.style.display === '') {
      cardEl.style.display = 'block';
    } else {
      cardEl.style.display = 'none';
    }
  };

  function renderCards() {
    const container = document.getElementById('wallet-cards-container');
    if (!container) return;
    container.innerHTML = '';

    if (!appState.cards || appState.cards.length === 0) {
      container.innerHTML = '<div style="color: var(--text-secondary); padding: 20px;">No cards added yet. Click "Add New Card" to get started.</div>';
      return;
    }

    appState.cards.forEach((card, index) => {
      // Determine gradient based on network/type
      let gradient = 'linear-gradient(135deg, #4F46E5, #3B82F6)'; // Default Visa/Blue
      if (card.network === 'Mastercard') gradient = 'linear-gradient(135deg, #111827, #374151)'; // Dark
      if (card.network === 'RuPay') gradient = 'linear-gradient(135deg, #10B981, #059669)'; // Green
      if (card.bank.toLowerCase().includes('sbi')) gradient = 'linear-gradient(135deg, #3B82F6, #1E40AF)'; // SBI Blue
      if (card.bank.toLowerCase().includes('hdfc')) gradient = 'linear-gradient(135deg, #111827, #DC2626)'; // HDFC Navy/Red

      const maskedNumber = '**** **** **** ' + (card.number.length >= 4 ? card.number.slice(-4) : card.number);

      const cardHTML = `
        <div class="card hover-scale col-span-4 wallet-card" style="background: ${gradient}; color: white; cursor: pointer;" onclick="toggleCardDetails(${index})">
          <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-4);">
            <span class="material-icons-round">contactless</span>
            <div style="text-align: right;">
              <span style="font-weight: bold; font-style: italic; display: block;">${card.network}</span>
              <span style="font-size: 11px; opacity: 0.8;">${card.bank} ${card.type}</span>
            </div>
          </div>
          <div style="font-size: 20px; letter-spacing: 2px; margin-bottom: var(--space-2); font-family: monospace;">${maskedNumber}</div>
          <div style="display: flex; justify-content: space-between; font-size: 12px; opacity: 0.9;">
            <span style="text-transform: uppercase;">${card.name}</span>
            <span>Click to Reveal</span>
          </div>

          <div id="card-details-${index}" style="display: none; margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.2);">
            <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
              <span style="opacity: 0.8;">Full Number:</span>
              <span style="font-family: monospace;">${card.number}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
              <span style="opacity: 0.8;">Expiry:</span>
              <span style="font-family: monospace;">${card.expiry}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
              <span style="opacity: 0.8;">CVV:</span>
              <span style="font-family: monospace;">${card.cvv}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 13px;">
              <span style="opacity: 0.8;">ATM PIN:</span>
              <span style="font-family: monospace;">${card.pin}</span>
            </div>
          </div>
        </div>
      `;
      container.innerHTML += cardHTML;
    });
  }

  window.openAddFundsModal = function(index) {
    document.getElementById('funds-goal-id').value = index;
    const fModal = document.getElementById('add-funds-modal');
    if (fModal) fModal.classList.add('active');
  };

  window.deleteGoal = function(index) {
    if (confirm('Are you sure you want to delete this goal? Any funds saved will be removed from your Total Savings.')) {
      appState.goals.splice(index, 1);
      saveState();
      updateUI();
    }
  };

  function renderGoals() {
    const container = document.getElementById('goals-container');
    if (!container) return;
    container.innerHTML = '';

    if (!appState.goals || appState.goals.length === 0) {
      container.innerHTML = '<div style="color: var(--text-secondary); padding: 20px;">No goals created yet. Click "Create Goal" to start saving!</div>';
      return;
    }

    appState.goals.forEach((goal, index) => {
      const saved = goal.saved || 0;
      const target = goal.target || 1; // avoid div by 0
      let percent = (saved / target) * 100;
      if (percent > 100) percent = 100;

      // Color logic based on percentage or icon
      let color = 'var(--primary-color)';
      if (percent >= 100) color = 'var(--success-color)';
      else if (goal.icon === 'health_and_safety') color = 'var(--success-color)';
      else if (goal.icon === 'star') color = 'var(--warning-color)';
      else if (goal.icon === 'flight') color = '#EC4899'; // pink
      else if (goal.icon === 'school') color = '#8B5CF6'; // purple

      const goalHTML = `
        <div class="card hover-scale col-span-4">
          <div class="card-header">
            <div style="display: flex; align-items: center; gap: 8px;">
              <h3 style="margin: 0;">${goal.name}</h3>
              ${goal.autoSavePercentage && goal.autoSavePercentage > 0 ? `<span style="background: var(--bg-app); color: var(--success-color); font-size: 10px; padding: 2px 6px; border-radius: 4px; font-weight: bold; border: 1px solid var(--success-color);">AUTO ${goal.autoSavePercentage}%</span>` : ''}
            </div>
            <div>
              <span class="material-icons-round hover-scale" style="color: var(--danger-color); font-size: 18px; cursor: pointer; margin-right: 8px; vertical-align: middle;" onclick="deleteGoal(${index})" title="Delete Goal">delete_outline</span>
              <span class="material-icons-round" style="color: ${color}; vertical-align: middle;">${goal.icon}</span>
            </div>
          </div>
          <div style="margin-bottom: var(--space-2);">
            <span class="metric-value" style="font-size: 24px;">${formatCurrency(saved)}</span>
            <span style="color: var(--text-secondary); font-size: 14px;">/ ${formatCurrency(target)}</span>
          </div>
          <div style="width: 100%; height: 8px; background: var(--bg-app); border-radius: 4px; margin-bottom: var(--space-2); overflow: hidden;">
            <div style="width: ${percent}%; height: 100%; background: ${color}; border-radius: 4px; transition: width 0.3s ease;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 12px; color: var(--text-secondary);">Target: ${goal.date}</span>
            <button class="btn-primary hover-scale" style="width: auto; padding: 6px 12px; font-size: 13px;" onclick="openAddFundsModal(${index})">Add Funds</button>
          </div>
        </div>
      `;
      container.innerHTML += goalHTML;
    });
  }

  if(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const type = document.getElementById('tx-type').value;
      const amount = parseFloat(document.getElementById('tx-amount').value);
      const category = document.getElementById('tx-category').value;
      const title = document.getElementById('tx-title').value;
      const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

      const newTx = { type, amount, category, title, date };
      
      appState.transactions.push(newTx);

      // Automated Salary Savings Logic
      if (type === 'income' && title.toLowerCase().includes('salary')) {
        if (appState.goals && appState.goals.length > 0) {
          appState.goals.forEach(goal => {
            if (goal.autoSavePercentage && goal.autoSavePercentage > 0) {
              const transferAmount = amount * (goal.autoSavePercentage / 100);
              goal.saved = (goal.saved || 0) + transferAmount;
            }
          });
        }
      }

      saveState();
      updateUI();

      form.reset();
      modal.classList.remove('active');
    });
  }

  if(formCard) {
    formCard.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const newCard = {
        bank: document.getElementById('card-bank').value,
        type: document.getElementById('card-type').value,
        network: document.getElementById('card-network').value,
        name: document.getElementById('card-name').value,
        number: document.getElementById('card-number').value,
        expiry: document.getElementById('card-expiry').value,
        cvv: document.getElementById('card-cvv').value,
        pin: document.getElementById('card-pin').value
      };
      
      if (!appState.cards) appState.cards = [];
      appState.cards.push(newCard);
      saveState();
      renderCards();

      formCard.reset();
      cardModal.classList.remove('active');
    });
  }

  if(formGoal) {
    formGoal.addEventListener('submit', (e) => {
      e.preventDefault();
      const autoSaveInput = document.getElementById('goal-autosave').value;
      const autoSavePercentage = autoSaveInput ? parseFloat(autoSaveInput) : 0;
      
      const newGoal = {
        name: document.getElementById('goal-name').value,
        target: parseFloat(document.getElementById('goal-target').value),
        date: document.getElementById('goal-date').value,
        icon: document.getElementById('goal-icon').value,
        autoSavePercentage: autoSavePercentage,
        saved: 0
      };
      if (!appState.goals) appState.goals = [];
      appState.goals.push(newGoal);
      saveState();
      updateUI(); // calls renderGoals and updates Total Savings metric

      formGoal.reset();
      goalModal.classList.remove('active');
    });
  }

  if(formFunds) {
    formFunds.addEventListener('submit', (e) => {
      e.preventDefault();
      const idx = parseInt(document.getElementById('funds-goal-id').value);
      const amount = parseFloat(document.getElementById('funds-amount').value);

      if (appState.goals && appState.goals[idx]) {
        appState.goals[idx].saved = (appState.goals[idx].saved || 0) + amount;
        saveState();
        updateUI(); // updates UI and metrics
      }

      formFunds.reset();
      fundsModal.classList.remove('active');
    });
  }

  if(formBill) {
    formBill.addEventListener('submit', (e) => {
      e.preventDefault();
      const newBill = {
        name: document.getElementById('bill-name').value,
        amount: parseFloat(document.getElementById('bill-amount').value),
        category: document.getElementById('bill-category').value,
        day: parseInt(document.getElementById('bill-day').value, 10),
        lastPaidMonth: null
      };
      
      if (!appState.bills) appState.bills = [];
      appState.bills.push(newBill);
      
      // Sort bills by due day
      appState.bills.sort((a, b) => a.day - b.day);
      
      saveState();
      updateUI();
      
      formBill.reset();
      billModal.classList.remove('active');
    });
  }

  // Export CSV Logic
  const btnExportCsv = document.getElementById('btn-export-csv');
  const btnExportCsvLarge = document.getElementById('btn-export-csv-large');
  
  function downloadCSV() {
    if (!appState.transactions || appState.transactions.length === 0) {
      alert("No transactions to export.");
      return;
    }
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Type,Category,Merchant/Title,Amount\n";
    
    appState.transactions.forEach(tx => {
      const row = [tx.date, tx.type, tx.category, `"${tx.title}"`, tx.amount].join(",");
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "finance_transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  if (btnExportCsv) btnExportCsv.addEventListener('click', downloadCSV);
  if (btnExportCsvLarge) btnExportCsvLarge.addEventListener('click', downloadCSV);

  // --- Heatmap Logic ---
  function renderHeatmap() {
    const container = document.getElementById('heatmap-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Create last 90 days
    const today = new Date();
    const days = 90;
    
    // Aggregate spending per day
    const spendingMap = {};
    let maxSpending = 0;
    
    if (appState && appState.transactions) {
      appState.transactions.forEach(tx => {
        if (tx.type === 'expense') {
          // Normalize date to YYYY-MM-DD
          const txDate = new Date(tx.date).toISOString().split('T')[0];
          spendingMap[txDate] = (spendingMap[txDate] || 0) + tx.amount;
          if (spendingMap[txDate] > maxSpending) maxSpending = spendingMap[txDate];
        }
      });
    }

    // Default max to avoid NaN if no transactions
    if (maxSpending === 0) maxSpending = 1000;

    // Generate cells
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      const spent = spendingMap[dateStr] || 0;
      
      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      cell.title = `${dateStr}: ₹${spent}`;
      
      // Determine intensity based on max spending
      let intensity = spent / maxSpending;
      
      if (spent === 0) {
        // Leave default var(--border-color)
      } else {
        // Add color based on dark mode & custom accent
        let hex = (isDarkMode ? currentAccent : '#000000').replace('#', '');
        let r = parseInt(hex.substring(0,2), 16) || 0;
        let g = parseInt(hex.substring(2,4), 16) || 0;
        let b = parseInt(hex.substring(4,6), 16) || 0;
        
        // Boost opacity slightly so low spend is still visible
        let opacity = Math.max(0.3, intensity);
        cell.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${opacity})`;
      }
      
      container.appendChild(cell);
    }
  }

  // Hook heatmap into updateUI
  const originalUpdateUI = updateUI;
  updateUI = function() {
    originalUpdateUI();
    renderHeatmap();
  };

  // Init
  updateChartTheme();
  renderHeatmap();
  
  // Check active session on load
  const activeSession = localStorage.getItem('financeCurrentUser');
  if (activeSession) {
    const session = JSON.parse(activeSession);
    loginUser(session.email, session.name);
  } else {
    if(authScreen) authScreen.style.display = 'flex';
    if(mainApp) mainApp.style.display = 'none';
  }
});
