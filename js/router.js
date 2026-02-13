/* router.js — Screen show/hide navigation */

const Router = {
  screens: [
    'screen-welcome',
    'screen-waiting-room',
    'screen-interview',
    'screen-diagnosis',
    'screen-criteria',
    'screen-dimensions',
    'screen-summary'
  ],

  navigate(screenId) {
    this.screens.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        if (id === screenId) {
          el.classList.add('active');
        } else {
          el.classList.remove('active');
        }
      }
    });
    // Scroll to top
    window.scrollTo(0, 0);
  },

  toWelcome()     { this.navigate('screen-welcome'); },
  toWaitingRoom() { this.navigate('screen-waiting-room'); WaitingRoom.render(); },
  toInterview()   { this.navigate('screen-interview'); InterviewScreen.render(); },
  toDiagnosis()   { this.navigate('screen-diagnosis'); DiagnosisScreen.render(); },
  toCriteria()    { this.navigate('screen-criteria'); CriteriaScreen.render(); },
  toDimensions()  { this.navigate('screen-dimensions'); DimensionsScreen.render(); },
  toSummary()     { this.navigate('screen-summary'); SummaryScreen.render(); }
};
