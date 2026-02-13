/* dimensions.js — 6 D's rating (step 3) with inline feedback */

const DimensionsScreen = {
  render() {
    const patient = PatientsData.get(AppState.currentPatientId);
    document.getElementById('dimensions-patient-name').textContent = patient.name;

    const dims = DimensionsData.getAll();
    const container = document.getElementById('dimensions-form');
    const ratings = ['none', 'mild', 'moderate', 'severe'];

    container.innerHTML = dims.map(d => `
      <div class="dimension-row">
        <div class="dimension-info">
          <h4>${d.name}</h4>
          <p>${d.description}</p>
        </div>
        <div class="dimension-ratings">
          ${ratings.map(r => `
            <label class="rating-option">
              <input type="radio" name="dim-${d.id}" value="${r}">
              <span class="rating-label">${r.charAt(0).toUpperCase() + r.slice(1)}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `).join('');

    // Click handlers for visual selection fallback
    container.querySelectorAll('.rating-option').forEach(label => {
      label.addEventListener('click', () => {
        const row = label.closest('.dimension-ratings');
        row.querySelectorAll('.rating-option').forEach(l => l.classList.remove('selected'));
        label.classList.add('selected');
      });
    });

    // Restore nav buttons
    const navButtons = document.querySelector('#screen-dimensions .screen-nav-buttons');
    navButtons.innerHTML = `
      <button id="btn-dimensions-back" class="btn btn-secondary">Back to Criteria</button>
      <button id="btn-dimensions-submit" class="btn btn-primary">Submit Assessment</button>
    `;

    document.getElementById('btn-dimensions-back').addEventListener('click', () => {
      AppState.dimensionRatings = {};
      Router.toCriteria();
    });

    document.getElementById('btn-dimensions-submit').addEventListener('click', () => {
      const dims = DimensionsData.getAll();
      let allRated = true;
      dims.forEach(d => {
        const selected = document.querySelector(`input[name="dim-${d.id}"]:checked`);
        if (selected) {
          AppState.setDimensionRating(d.id, selected.value);
        } else {
          allRated = false;
        }
      });

      if (!allRated) {
        alert('Please rate all 6 dimensions before submitting.');
        return;
      }

      AppState.save();
      this.showFeedback();
    });
  },

  showFeedback() {
    const patientData = PatientsData.getFullData(AppState.currentPatientId);
    const dimScore = Scoring.scoreDimensions(patientData);

    const container = document.getElementById('dimensions-form');
    container.innerHTML = `
      <div class="inline-feedback-panel">
        <p class="feedback-summary">${dimScore.matchCount} of ${dimScore.totalDimensions} dimensions matched the suggested rating.</p>
        <table class="dimensions-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Your Rating</th>
              <th>Suggested Rating</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            ${dimScore.details.map(dim => `
              <tr class="${dim.match ? 'match' : 'mismatch'}">
                <td>${dim.name}</td>
                <td>${dim.studentRating}</td>
                <td>${dim.correctRating}</td>
                <td>${dim.match ? '&#10003;' : '&#10007;'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    // Replace nav buttons
    const navButtons = document.querySelector('#screen-dimensions .screen-nav-buttons');
    navButtons.innerHTML = `<button class="btn btn-primary" id="btn-dimensions-continue">Continue to Summary</button>`;
    document.getElementById('btn-dimensions-continue').addEventListener('click', () => {
      Router.toSummary();
    });
  }
};
