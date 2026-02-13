/* dimensions.js — 6 D's definitions */

const DimensionsData = {
  _dimensions: [
    {
      id: 'deviance',
      name: 'Deviance',
      description: 'How much does this person\'s behavior, thoughts, or emotions differ from what is considered typical or expected in their cultural context?'
    },
    {
      id: 'dangerous',
      name: 'Dangerous',
      description: 'To what extent does this person pose a risk of harm to themselves or others?'
    },
    {
      id: 'distress',
      name: 'Distress',
      description: 'How much subjective emotional suffering or distress is this person experiencing?'
    },
    {
      id: 'dysfunction',
      name: 'Dysfunction',
      description: 'How much is this person\'s condition interfering with their daily life, work, relationships, or self-care?'
    },
    {
      id: 'duration',
      name: 'Duration',
      description: 'How long has this person been experiencing these symptoms? Are they acute, recurring, or chronic?'
    },
    {
      id: 'disturbance',
      name: 'Disturbance',
      description: 'How much do this person\'s symptoms disturb or affect those around them (family, friends, coworkers, community)?'
    }
  ],

  getAll() { return this._dimensions; },

  getById(id) {
    return this._dimensions.find(d => d.id === id) || null;
  }
};
