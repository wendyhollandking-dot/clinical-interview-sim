/* summary.js — Concise final overview with stars */

const SummaryScreen = {
  render() {
    const patient = PatientsData.get(AppState.currentPatientId);
    document.getElementById('summary-patient-name').textContent = patient.name;

    const scores = Scoring.calculate(AppState.currentPatientId);
    if (!scores) return;

    // Save completion
    AppState.markPatientComplete(AppState.currentPatientId, scores);

    const container = document.getElementById('summary-content');
    container.innerHTML = `
      ${this.renderStarOverview(scores)}
      ${this.renderQuickRecap(scores)}
      ${this.renderInterviewReview(scores)}
    `;
  },

  renderStars(points, maxPoints) {
    const proportion = maxPoints > 0 ? points / maxPoints : 0;
    const starValue = proportion * 5;
    const fullStars = Math.floor(starValue);
    const partialWidth = Math.round((starValue - fullStars) * 100);
    const emptyStars = 5 - fullStars - (partialWidth > 0 ? 1 : 0);

    let html = '<span class="stars">';
    for (let i = 0; i < fullStars; i++) {
      html += '<span class="star star-full">&#9733;</span>';
    }
    if (partialWidth > 0) {
      html += `<span class="star star-partial"><span class="star-bg">&#9733;</span><span class="star-fill" style="width:${partialWidth}%">&#9733;</span></span>`;
    }
    for (let i = 0; i < emptyStars; i++) {
      html += '<span class="star star-empty">&#9733;</span>';
    }
    html += '</span>';
    return html;
  },

  renderStarOverview(scores) {
    return `
      <div class="score-overview">
        <div class="total-score">
          ${this.renderStars(scores.total, 50)}
          <p class="total-score-label">Overall Performance</p>
        </div>
        <div class="score-bars">
          ${this.renderScoreRow('Diagnosis', scores.diagnosis.points, scores.diagnosis.maxPoints)}
          ${this.renderScoreRow('DSM Criteria', scores.criteria.points, scores.criteria.maxPoints)}
          ${this.renderScoreRow('6 D\'s Assessment', scores.dimensions.points, scores.dimensions.maxPoints)}
          ${this.renderScoreRow('Interview Quality', scores.interview.points, scores.interview.maxPoints)}
        </div>
      </div>
    `;
  },

  renderScoreRow(label, points, maxPoints) {
    const pct = Math.round((points / maxPoints) * 100);
    const colorClass = pct >= 80 ? 'bar-excellent' : pct >= 60 ? 'bar-good' : pct >= 40 ? 'bar-fair' : 'bar-poor';
    return `
      <div class="score-bar-row">
        <span class="score-bar-label">${label}</span>
        <div class="score-bar-track">
          <div class="score-bar-fill ${colorClass}" style="width: ${pct}%"></div>
        </div>
        <span class="score-bar-stars">${this.renderStars(points, maxPoints)}</span>
      </div>
    `;
  },

  renderQuickRecap(scores) {
    const d = scores.diagnosis;
    const c = scores.criteria;
    const dim = scores.dimensions;

    return `
      <div class="summary-section summary-recap">
        <h3>Quick Recap</h3>
        <div class="recap-row ${d.correct ? 'match' : 'mismatch'}">
          <span class="recap-icon">${d.correct ? '&#10003;' : '&#10007;'}</span>
          <span><strong>Diagnosis:</strong> ${d.selected} ${!d.correct ? `(Correct: ${d.correctAnswer})` : ''}</span>
        </div>
        <div class="recap-row">
          <span class="recap-icon">&#9679;</span>
          <span><strong>Criteria:</strong> ${c.correctCount} of ${c.totalItems} correctly identified</span>
        </div>
        <div class="recap-row">
          <span class="recap-icon">&#9679;</span>
          <span><strong>6 D's:</strong> ${dim.matchCount} of ${dim.totalDimensions} matched the suggested rating</span>
        </div>
      </div>
    `;
  },

  renderInterviewReview(scores) {
    const s = scores.interview;
    return `
      <div class="summary-section">
        <h3>Interview Review</h3>
        <div class="interview-review">
          ${s.details.map((d, i) => `
            <div class="review-row quality-${d.quality}">
              <span class="review-turn">Turn ${i + 1}</span>
              <span class="review-question">${d.question}</span>
              <span class="review-badge badge-${d.quality}">${d.quality}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};
