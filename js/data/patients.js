/* patients.js — Patient index (metadata for all 4) */

const PatientsData = {
  _patients: [
    {
      id: 'mariah',
      name: 'Mariah Thompson',
      age: 24,
      avatar: 'MT',
      occupation: 'Marketing Associate',
      presentingConcern: '"I just feel like I can\'t get it together lately. Everything feels heavy."',
      briefDescription: 'Recent college graduate who moved to a new city for her first job.'
    },
    {
      id: 'liam',
      name: 'Liam Chen',
      age: 31,
      avatar: 'LC',
      occupation: 'Software Engineer / Team Lead',
      presentingConcern: '"I can\'t stop worrying about everything. My mind just won\'t turn off."',
      briefDescription: 'Recently promoted to team lead, planning his wedding.'
    },
    {
      id: 'sophia',
      name: 'Sophia Martinez',
      age: 28,
      avatar: 'SM',
      occupation: 'Elementary School Teacher',
      presentingConcern: '"I went to the ER because I thought I was having a heart attack."',
      briefDescription: 'Came via ER referral after a cardiac scare that was medically cleared.'
    },
    {
      id: 'adnan',
      name: 'Adnan Hassan',
      age: 35,
      avatar: 'AH',
      occupation: 'Paramedic (currently on desk duty)',
      presentingConcern: '"My supervisor made me come. I don\'t really think I need to be here."',
      briefDescription: 'Paramedic placed on desk duty after a critical incident.'
    }
  ],

  _fullData: {},

  registerPatientData(id, data) {
    this._fullData[id] = data;
  },

  getAll() {
    return this._patients;
  },

  get(id) {
    return this._patients.find(p => p.id === id) || null;
  },

  getFullData(id) {
    return this._fullData[id] || null;
  }
};
