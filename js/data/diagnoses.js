/* diagnoses.js — 10 diagnosis options */

const DiagnosesData = {
  _list: [
    { id: 'mdd', name: 'Major Depressive Disorder', code: 'F32.1' },
    { id: 'gad', name: 'Generalized Anxiety Disorder', code: 'F41.1' },
    { id: 'panic', name: 'Panic Disorder', code: 'F41.0' },
    { id: 'ptsd', name: 'Posttraumatic Stress Disorder', code: 'F43.10' },
    { id: 'adjustment', name: 'Adjustment Disorder', code: 'F43.20' },
    { id: 'social-anxiety', name: 'Social Anxiety Disorder', code: 'F40.10' },
    { id: 'dysthymia', name: 'Persistent Depressive Disorder (Dysthymia)', code: 'F34.1' },
    { id: 'acute-stress', name: 'Acute Stress Disorder', code: 'F43.0' }
  ],

  getAll() { return this._list; },

  getById(id) {
    return this._list.find(d => d.id === id) || null;
  }
};
