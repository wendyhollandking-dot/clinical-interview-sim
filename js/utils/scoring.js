/* scoring.js — Diagnosis, criteria, dimensions, interview scoring */

const Scoring = {
  /**
   * Calculate all scores for the current patient session.
   * Returns { diagnosis, criteria, dimensions, interview, total }
   */
  calculate(patientId) {
    const patientData = PatientsData.getFullData(patientId);
    if (!patientData) return null;

    const diagScore = this.scoreDiagnosis(patientData);
    const critScore = this.scoreCriteria(patientData);
    const dimScore = this.scoreDimensions(patientData);
    const intScore = this.scoreInterview();

    return {
      diagnosis: diagScore,
      criteria: critScore,
      dimensions: dimScore,
      interview: intScore,
      total: diagScore.points + critScore.points + dimScore.points + intScore.points
    };
  },

  /**
   * Diagnosis scoring — 15 points
   */
  scoreDiagnosis(patientData) {
    const correct = AppState.selectedDiagnosis === patientData.correctDiagnosis;
    const attempts = AppState.diagnosisAttempts || 0;
    // Full credit on first try, reduced for retries
    let points = 0;
    if (correct) {
      if (attempts === 0) points = 15;
      else if (attempts === 1) points = 10;
      else if (attempts === 2) points = 7;
      else points = 4;
    }
    const selectedDiag = DiagnosesData.getById(AppState.selectedDiagnosis);
    const correctDiag = DiagnosesData.getById(patientData.correctDiagnosis);

    let explanation = '';
    if (!correct && patientData.commonMistakes) {
      const mistake = patientData.commonMistakes[AppState.selectedDiagnosis];
      if (mistake) {
        explanation = mistake;
      } else {
        explanation = 'Review the symptom pattern, duration, and what the patient shared with you, and try again.';
      }
    }

    return {
      points,
      maxPoints: 15,
      correct,
      selected: selectedDiag ? selectedDiag.name : 'Unknown',
      correctAnswer: correctDiag ? correctDiag.name : 'Unknown',
      explanation
    };
  },

  /**
   * Criteria scoring — 13 points
   */
  scoreCriteria(patientData) {
    const correctCriteria = patientData.correctCriteria || [];
    const studentCriteria = AppState.selectedCriteria || [];

    // Get all criteria for the correct diagnosis
    const allCriteria = DSMCriteriaData.getCriteriaFor(patientData.correctDiagnosis) || [];

    let correctCount = 0;
    const details = [];

    allCriteria.forEach(c => {
      const studentChecked = studentCriteria.includes(c.id);
      const isCorrect = correctCriteria.includes(c.id);

      if (studentChecked === isCorrect) {
        correctCount++;
      }

      details.push({
        id: c.id,
        label: c.label,
        studentChecked,
        isCorrect,
        match: studentChecked === isCorrect
      });
    });

    const proportion = allCriteria.length > 0 ? correctCount / allCriteria.length : 0;
    const points = Math.round(proportion * 13);

    return {
      points,
      maxPoints: 13,
      correctCount,
      totalItems: allCriteria.length,
      details
    };
  },

  /**
   * Dimensions scoring — 12 points (2 per dimension)
   */
  scoreDimensions(patientData) {
    const correct = patientData.correctDimensions || {};
    const student = AppState.dimensionRatings || {};
    const dims = DimensionsData.getAll();

    let matchCount = 0;
    const details = [];

    dims.forEach(d => {
      const studentRating = student[d.id] || 'none';
      const correctRating = correct[d.id] || 'none';
      const isMatch = studentRating === correctRating;
      if (isMatch) matchCount++;

      details.push({
        id: d.id,
        name: d.name,
        studentRating,
        correctRating,
        match: isMatch
      });
    });

    const points = Math.round((matchCount / dims.length) * 12);

    return {
      points,
      maxPoints: 12,
      matchCount,
      totalDimensions: dims.length,
      details
    };
  },

  /**
   * Interview quality scoring — 10 points
   * Based on quality ratings of chosen questions
   */
  scoreInterview() {
    const history = AppState.interviewHistory || [];
    if (history.length === 0) return { points: 0, maxPoints: 10, details: [] };

    const qualityPoints = { excellent: 4, good: 3, fair: 2, poor: 1 };
    let totalQuality = 0;
    const maxQuality = history.length * 4; // if every question were excellent

    const details = history.map(h => {
      const qp = qualityPoints[h.option.quality] || 2;
      totalQuality += qp;
      return {
        question: h.option.question,
        quality: h.option.quality,
        qualityPoints: qp
      };
    });

    const proportion = maxQuality > 0 ? totalQuality / maxQuality : 0;
    const points = Math.round(proportion * 10);

    return {
      points,
      maxPoints: 10,
      averageQuality: (totalQuality / history.length).toFixed(1),
      finalRapport: AppState.rapport,
      details
    };
  }
};
