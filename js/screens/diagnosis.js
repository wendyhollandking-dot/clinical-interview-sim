/* diagnosis.js — Diagnosis picker (step 1) with inline feedback */

const DiagnosisScreen = {
  render() {
    const patient = PatientsData.get(AppState.currentPatientId);
    document.getElementById('diag-patient-name').textContent = patient.name;

    const container = document.getElementById('diagnosis-options');
    const diagnoses = DiagnosesData.getAll();

    container.innerHTML = diagnoses.map(d => `
      <button class="diagnosis-option-btn" data-diagnosis-id="${d.id}">
        <span class="diagnosis-name">${d.name}</span>
        <span class="diagnosis-code">${d.code}</span>
      </button>
    `).join('');

    container.querySelectorAll('.diagnosis-option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.diagnosis-option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        AppState.setDiagnosis(btn.dataset.diagnosisId);
        document.getElementById('btn-diagnosis-confirm').style.display = 'inline-block';
      });
    });

    // Restore nav buttons to default state
    const navButtons = document.querySelector('#screen-diagnosis .screen-nav-buttons');
    navButtons.innerHTML = `
      <button id="btn-diagnosis-back-interview" class="btn btn-secondary">Back to Interview</button>
      <button id="btn-diagnosis-confirm" class="btn btn-primary" style="display:none;">Confirm Diagnosis</button>
    `;
    document.getElementById('btn-diagnosis-back-interview').addEventListener('click', () => {
      AppState.setDiagnosis(null);
      Router.toInterview();
    });
    document.getElementById('btn-diagnosis-confirm').addEventListener('click', () => {
      if (AppState.selectedDiagnosis) {
        AppState.save();
        DiagnosisScreen.showFeedback();
      }
    });
  },

  showFeedback() {
    const patient = PatientsData.get(AppState.currentPatientId);
    const patientData = PatientsData.getFullData(AppState.currentPatientId);
    const diagScore = Scoring.scoreDiagnosis(patientData);

    const container = document.getElementById('diagnosis-options');

    if (diagScore.correct) {
      // Correct — show confirmation and continue
      container.innerHTML = `
        <div class="inline-feedback-panel">
          <div class="diagnosis-result correct">
            <span class="result-icon">&#10003;</span>
            <div>
              <p><strong>Your answer:</strong> ${diagScore.selected}</p>
              <p class="result-explanation">That's correct!</p>
            </div>
          </div>
          ${patientData.diagnosticTip ? `<p class="diagnostic-tip"><strong>Clinical note:</strong> ${patientData.diagnosticTip}</p>` : ''}
        </div>
      `;

      const navButtons = document.querySelector('#screen-diagnosis .screen-nav-buttons');
      navButtons.innerHTML = `<button class="btn btn-primary" id="btn-diagnosis-continue">Continue to Criteria</button>`;
      document.getElementById('btn-diagnosis-continue').addEventListener('click', () => {
        Router.toCriteria();
      });
    } else {
      // Incorrect — show feedback but not the correct answer, send back to try again
      container.innerHTML = `
        <div class="inline-feedback-panel">
          <div class="diagnosis-result incorrect">
            <span class="result-icon">&#10007;</span>
            <div>
              <p><strong>Your answer:</strong> ${diagScore.selected}</p>
              <p class="result-explanation">That's not quite right. ${diagScore.explanation || 'Review the symptoms and their pattern, and try again.'}</p>
            </div>
          </div>
        </div>
      `;

      AppState.incrementDiagnosisAttempts();
      AppState.save();

      const navButtons = document.querySelector('#screen-diagnosis .screen-nav-buttons');
      navButtons.innerHTML = `<button class="btn btn-primary" id="btn-diagnosis-tryagain">Try Again</button>`;
      document.getElementById('btn-diagnosis-tryagain').addEventListener('click', () => {
        AppState.setDiagnosis(null);
        DiagnosisScreen.render();
      });
    }
  }
};
