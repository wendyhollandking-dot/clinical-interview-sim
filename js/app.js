/* app.js — Entry point, event delegation, boot */

(function () {
  'use strict';

  // Boot
  function init() {
    // Load persisted state
    AppState.load();

    // Wire up global event listeners
    document.getElementById('btn-start').addEventListener('click', () => {
      Router.toWaitingRoom();
    });

    document.getElementById('btn-ready-diagnose').addEventListener('click', () => {
      Router.toDiagnosis();
    });

    document.getElementById('btn-back-to-waiting').addEventListener('click', () => {
      if (AppState.interviewHistory.length > 0) {
        if (!confirm('Leave this interview? Your progress with this patient will be lost.')) {
          return;
        }
      }
      AppState.reset();
      AppState.clearSession();
      Router.toWaitingRoom();
    });

    document.getElementById('btn-back-waiting').addEventListener('click', () => {
      AppState.reset();
      AppState.clearSession();
      Router.toWaitingRoom();
    });

    // Note: diagnosis screen buttons are wired up in DiagnosisScreen.render()

    document.getElementById('btn-reset').addEventListener('click', () => {
      if (confirm('Reset all progress? This will clear all completed patient data.')) {
        AppState.clearAll();
        Router.toWaitingRoom();
      }
    });

    // Check for in-progress session
    if (AppState.currentPatientId) {
      // Resume interrupted session — go to appropriate screen
      if (AppState.selectedDiagnosis && Object.keys(AppState.dimensionRatings).length === 6) {
        Router.toSummary();
      } else if (AppState.selectedDiagnosis && AppState.selectedCriteria.length > 0) {
        Router.toDimensions();
      } else if (AppState.selectedDiagnosis) {
        Router.toCriteria();
      } else if (AppState.interviewHistory.length > 0) {
        // Resume interview — replay history then show next turn
        Router.toInterview();
      } else {
        Router.toInterview();
      }
    } else if (Object.keys(AppState.completedPatients).length > 0) {
      // Has completed patients — go to waiting room
      Router.toWaitingRoom();
    }
    // Otherwise stay on welcome screen (default)
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
