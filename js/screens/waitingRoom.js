/* waitingRoom.js — Patient cards + completion status */

const WaitingRoom = {
  renderStars(points, maxPoints) {
    const proportion = maxPoints > 0 ? points / maxPoints : 0;
    const starValue = proportion * 5;
    const fullStars = Math.floor(starValue);
    const hasPartial = (starValue - fullStars) > 0.1;
    const emptyStars = 5 - fullStars - (hasPartial ? 1 : 0);

    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<span class="star star-full">&#9733;</span>';
    if (hasPartial) html += '<span class="star star-half">&#9733;</span>';
    for (let i = 0; i < emptyStars; i++) html += '<span class="star star-empty">&#9733;</span>';
    return html;
  },

  render() {
    const container = document.getElementById('patient-cards');
    const patients = PatientsData.getAll();

    container.innerHTML = patients.map(p => {
      const completed = AppState.completedPatients[p.id];
      const score = completed ? completed.score : null;
      const statusClass = completed ? 'completed' : '';
      const statusBadge = completed
        ? `<span class="badge badge-complete">Completed ${this.renderStars(score.total, 50)}</span>`
        : `<span class="badge badge-new">New Patient</span>`;

      return `
        <div class="patient-card ${statusClass}" data-patient-id="${p.id}">
          <div class="patient-card-avatar">${p.avatar}</div>
          <div class="patient-card-info">
            <h3>${p.name}</h3>
            <p class="patient-card-meta">${p.age} years old &middot; ${p.occupation}</p>
            <p class="patient-card-concern">${p.presentingConcern}</p>
            ${statusBadge}
          </div>
        </div>
      `;
    }).join('');

    // Progress summary
    const completedCount = Object.keys(AppState.completedPatients).length;
    const progressEl = document.getElementById('progress-summary');
    if (completedCount > 0) {
      progressEl.innerHTML = `<strong>${completedCount}/4 patients seen</strong>`;
      progressEl.style.display = 'block';
    } else {
      progressEl.style.display = 'none';
    }

    // Click handlers
    container.querySelectorAll('.patient-card').forEach(card => {
      card.addEventListener('click', () => {
        const patientId = card.dataset.patientId;
        AppState.startInterview(patientId);
        AppState.save();
        Router.toInterview();
      });
    });
  }
};
