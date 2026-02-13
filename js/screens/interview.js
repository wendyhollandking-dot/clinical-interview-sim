/* interview.js — Turn loop, option filtering, response/feedback display */

const InterviewScreen = {
  render() {
    const patient = PatientsData.get(AppState.currentPatientId);
    if (!patient) return;

    document.getElementById('interview-patient-name').textContent = patient.name;

    // Clear history display
    document.getElementById('interview-history').innerHTML = '';

    // If resuming mid-interview, replay previous choices into history
    if (AppState.interviewHistory.length > 0) {
      AppState.interviewHistory.forEach(h => {
        this.addToHistory(h.option);
      });
    }

    this.renderTurn();
  },

  renderTurn() {
    const patient = PatientsData.get(AppState.currentPatientId);
    const patientData = PatientsData.getFullData(AppState.currentPatientId);
    if (!patientData) return;

    const turnIndex = AppState.currentTurn;
    const turns = patientData.turns;

    // Update turn counter
    document.getElementById('interview-turn-counter').textContent =
      `Turn ${turnIndex + 1} of ${turns.length}`;

    // Show/hide "Ready to Diagnose" button after turn 7
    const diagnoseBtn = document.getElementById('btn-ready-diagnose');
    if (turnIndex >= 7) {
      diagnoseBtn.style.display = 'inline-block';
    } else {
      diagnoseBtn.style.display = 'none';
    }

    // If we've gone through all turns, show diagnose prompt
    if (turnIndex >= turns.length) {
      this.showEndOfInterview();
      return;
    }

    const turn = turns[turnIndex];
    const availableOptions = Conditions.getAvailableOptions(
      turn.options, AppState.tags, AppState.rapport
    );

    // Render options
    const optionsContainer = document.getElementById('interview-options');
    optionsContainer.innerHTML = `
      <div class="turn-prompt">
        <p class="turn-context">${turn.context || 'Choose your next question:'}</p>
      </div>
      <div class="options-list">
        ${availableOptions.map((opt, i) => `
          <button class="option-btn" data-option-index="${turn.options.indexOf(opt)}">
            <span class="option-text">${opt.question}</span>
          </button>
        `).join('')}
      </div>
    `;

    // Attach click handlers
    optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const optIndex = parseInt(btn.dataset.optionIndex);
        this.selectOption(turn, optIndex);
      });
    });
  },

  selectOption(turn, optionIndex) {
    const option = turn.options[optionIndex];

    // Update state
    AppState.recordChoice(AppState.currentTurn, optionIndex, option);
    AppState.addTags(option.tags);
    AppState.adjustRapport(option.rapportImpact || 0);
    AppState.addSymptoms(option.symptomsRevealed);
    AppState.save();

    // Show response in history
    this.addToHistory(option);

    // Advance turn
    AppState.advanceTurn();
    AppState.save();

    // Render next turn after a brief pause
    setTimeout(() => this.renderTurn(), 100);
  },

  addToHistory(option) {
    const history = document.getElementById('interview-history');
    const qualityClass = `quality-${option.quality}`;

    const entry = document.createElement('div');
    entry.className = 'history-entry';
    entry.innerHTML = `
      <div class="history-question ${qualityClass}">
        <span class="history-label">You asked:</span>
        <p>${option.question}</p>
      </div>
      <div class="history-response">
        <span class="history-label">${this.getPatientFirstName()} responds:</span>
        <p>${option.response}</p>
      </div>
      <div class="history-feedback ${qualityClass}">
        <span class="feedback-badge">${this.getQualityLabel(option.quality)}</span>
        <p>${option.feedback}</p>
      </div>
    `;
    history.appendChild(entry);

    // Scroll to latest
    entry.scrollIntoView({ behavior: 'smooth', block: 'end' });
  },

  getPatientFirstName() {
    const patient = PatientsData.get(AppState.currentPatientId);
    return patient ? patient.name.split(' ')[0] : 'Patient';
  },

  getQualityLabel(quality) {
    const labels = {
      excellent: 'Excellent Question',
      good: 'Good Question',
      fair: 'Fair Question',
      poor: 'Poor Question'
    };
    return labels[quality] || quality;
  },

  showEndOfInterview() {
    const optionsContainer = document.getElementById('interview-options');
    optionsContainer.innerHTML = `
      <div class="end-interview">
        <p>You've completed the interview. It's time to formulate your diagnosis.</p>
        <button class="btn btn-primary" id="btn-go-diagnose">Proceed to Diagnosis</button>
      </div>
    `;
    document.getElementById('btn-go-diagnose').addEventListener('click', () => {
      Router.toDiagnosis();
    });

    // Also show header button
    document.getElementById('btn-ready-diagnose').style.display = 'inline-block';
  }
};
