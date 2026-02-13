/* state.js — Central application state + named mutators */

const AppState = {
  // Which patient is currently being interviewed (null or patient id)
  currentPatientId: null,

  // Current turn index for the active interview
  currentTurn: 0,

  // Accumulated tags from chosen options (Set-like array)
  tags: [],

  // Current rapport level (0-10, starts at 5)
  rapport: 5,

  // History of choices: [{turnIndex, optionIndex, option}]
  interviewHistory: [],

  // Symptoms revealed so far (array of strings)
  symptomsRevealed: [],

  // Diagnosis phase
  selectedDiagnosis: null,
  diagnosisAttempts: 0,
  selectedCriteria: [],     // indices of checked criteria
  dimensionRatings: {},     // {deviance: 'none'|'mild'|'moderate'|'severe', ...}

  // Per-patient completion data: { patientId: { completed: true, score: {...} } }
  completedPatients: {},

  // ---- Mutators ----

  reset() {
    this.currentPatientId = null;
    this.currentTurn = 0;
    this.tags = [];
    this.rapport = 5;
    this.interviewHistory = [];
    this.symptomsRevealed = [];
    this.selectedDiagnosis = null;
    this.diagnosisAttempts = 0;
    this.selectedCriteria = [];
    this.dimensionRatings = {};
  },

  startInterview(patientId) {
    this.reset();
    this.currentPatientId = patientId;
  },

  advanceTurn() {
    this.currentTurn++;
  },

  addTags(newTags) {
    if (!newTags) return;
    newTags.forEach(t => {
      if (!this.tags.includes(t)) this.tags.push(t);
    });
  },

  adjustRapport(delta) {
    this.rapport = Math.max(0, Math.min(10, this.rapport + delta));
  },

  recordChoice(turnIndex, optionIndex, option) {
    this.interviewHistory.push({ turnIndex, optionIndex, option });
  },

  addSymptoms(symptoms) {
    if (!symptoms) return;
    symptoms.forEach(s => {
      if (!this.symptomsRevealed.includes(s)) this.symptomsRevealed.push(s);
    });
  },

  setDiagnosis(diagnosisId) {
    this.selectedDiagnosis = diagnosisId;
  },

  incrementDiagnosisAttempts() {
    this.diagnosisAttempts++;
  },

  setCriteria(criteriaIndices) {
    this.selectedCriteria = criteriaIndices;
  },

  setDimensionRating(dimension, rating) {
    this.dimensionRatings[dimension] = rating;
  },

  markPatientComplete(patientId, scoreData) {
    this.completedPatients[patientId] = {
      completed: true,
      score: scoreData
    };
    this.save();
  },

  // ---- Persistence ----

  save() {
    try {
      localStorage.setItem('clinical-sim-completed', JSON.stringify(this.completedPatients));
      localStorage.setItem('clinical-sim-session', JSON.stringify({
        currentPatientId: this.currentPatientId,
        currentTurn: this.currentTurn,
        tags: this.tags,
        rapport: this.rapport,
        interviewHistory: this.interviewHistory,
        symptomsRevealed: this.symptomsRevealed,
        selectedDiagnosis: this.selectedDiagnosis,
        diagnosisAttempts: this.diagnosisAttempts,
        selectedCriteria: this.selectedCriteria,
        dimensionRatings: this.dimensionRatings
      }));
    } catch (e) {
      // localStorage may be unavailable
    }
  },

  load() {
    try {
      const completed = localStorage.getItem('clinical-sim-completed');
      if (completed) {
        this.completedPatients = JSON.parse(completed);
      }
      const session = localStorage.getItem('clinical-sim-session');
      if (session) {
        const data = JSON.parse(session);
        Object.assign(this, data);
      }
    } catch (e) {
      // ignore
    }
  },

  clearAll() {
    this.reset();
    this.completedPatients = {};
    try {
      localStorage.removeItem('clinical-sim-completed');
      localStorage.removeItem('clinical-sim-session');
    } catch (e) {
      // ignore
    }
  },

  clearSession() {
    try {
      localStorage.removeItem('clinical-sim-session');
    } catch (e) {
      // ignore
    }
  }
};
