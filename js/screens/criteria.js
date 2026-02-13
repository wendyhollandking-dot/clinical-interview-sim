/* criteria.js — DSM criteria checklist (step 2) with inline feedback */

const CriteriaScreen = {
  render() {
    const patient = PatientsData.get(AppState.currentPatientId);
    const patientData = PatientsData.getFullData(AppState.currentPatientId);
    const diagnosisId = AppState.selectedDiagnosis;
    const diagnosis = DiagnosesData.getById(diagnosisId);

    document.getElementById('criteria-diagnosis-name').textContent = diagnosis ? diagnosis.name : 'Unknown';
    document.getElementById('criteria-patient-name').textContent = patient.name;

    const criteria = DSMCriteriaData.getCriteriaFor(diagnosisId);
    const container = document.getElementById('criteria-checklist');

    if (!criteria || criteria.length === 0) {
      container.innerHTML = '<p class="no-criteria">No criteria available for this diagnosis.</p>';
      return;
    }

    // Hint: how many criteria apply (only if correct diagnosis)
    const correctCriteria = patientData ? (patientData.correctCriteria || []) : [];
    const isCorrectDiagnosis = patientData && diagnosisId === patientData.correctDiagnosis;
    const hintCount = isCorrectDiagnosis ? correctCriteria.length : null;

    let hintHTML = '';
    if (hintCount !== null) {
      hintHTML = `<div class="criteria-hint">
        <strong>Hint:</strong> Based on the interview, <strong>${hintCount}</strong> of the criteria below are clearly supported by what ${patient.name.split(' ')[0]} shared. Not every symptom you noticed will meet the full diagnostic threshold — select only the ones most clearly supported by the patient's own words.
      </div>`;
    } else {
      hintHTML = `<div class="criteria-hint">
        Review what ${patient.name.split(' ')[0]} shared during the interview and check all criteria you believe apply.
      </div>`;
    }

    container.innerHTML = hintHTML + criteria.map((c, i) => `
      <label class="criteria-item">
        <input type="checkbox" data-index="${i}" value="${c.id}">
        <span class="criteria-text">
          <strong>${c.label}</strong>
          <span class="criteria-description">${c.description}</span>
        </span>
      </label>
    `).join('');

    // Restore nav buttons
    const navButtons = document.querySelector('#screen-criteria .screen-nav-buttons');
    navButtons.innerHTML = `
      <button id="btn-criteria-back" class="btn btn-secondary">Back to Diagnosis</button>
      <button id="btn-criteria-submit" class="btn btn-primary">Submit Criteria</button>
    `;

    document.getElementById('btn-criteria-back').addEventListener('click', () => {
      AppState.setDiagnosis(null);
      AppState.setCriteria([]);
      Router.toDiagnosis();
    });

    document.getElementById('btn-criteria-submit').addEventListener('click', () => {
      const checked = [];
      container.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
        checked.push(cb.value);
      });
      AppState.setCriteria(checked);
      AppState.save();
      this.showFeedback();
    });
  },

  showFeedback() {
    const patient = PatientsData.get(AppState.currentPatientId);
    const patientData = PatientsData.getFullData(AppState.currentPatientId);
    const critScore = Scoring.scoreCriteria(patientData);
    const evidence = (patientData && patientData.criteriaEvidence) || {};

    const container = document.getElementById('criteria-checklist');
    container.innerHTML = `
      <div class="inline-feedback-panel">
        <p class="feedback-summary">${critScore.correctCount} of ${critScore.totalItems} criteria correctly identified.</p>
        <div class="criteria-results">
          ${critScore.details.map(d => {
            const evidenceText = evidence[d.id] || '';
            return `
              <div class="criteria-result-row ${d.match ? 'match' : 'mismatch'}">
                <span class="criteria-status">${d.match ? '&#10003;' : '&#10007;'}</span>
                <div class="criteria-result-content">
                  <span class="criteria-label">${d.label}</span>
                  <span class="criteria-detail">
                    ${d.isCorrect ? '(Applies)' : '(Does not apply)'}
                    ${!d.match ? (d.studentChecked ? ' — You checked this but it does not apply' : ' — You missed this') : ''}
                  </span>
                  ${evidenceText ? `<span class="criteria-evidence">${evidenceText}</span>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    // Replace nav buttons
    const navButtons = document.querySelector('#screen-criteria .screen-nav-buttons');
    navButtons.innerHTML = `<button class="btn btn-primary" id="btn-criteria-continue">Continue to Dimensional Assessment</button>`;
    document.getElementById('btn-criteria-continue').addEventListener('click', () => {
      Router.toDimensions();
    });
  }
};
