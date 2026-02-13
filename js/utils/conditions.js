/* conditions.js — Evaluates which options are available per turn */

const Conditions = {
  /**
   * Filter turn options based on current state (tags, rapport).
   * Every turn must have at least 2 unconditional options.
   */
  getAvailableOptions(turnOptions, tags, rapport) {
    return turnOptions.filter(option => {
      // If no conditions, always available
      if (!option.conditions) return true;

      // Check required tags
      if (option.conditions.requiredTags) {
        const hasAll = option.conditions.requiredTags.every(t => tags.includes(t));
        if (!hasAll) return false;
      }

      // Check excluded tags
      if (option.conditions.excludedTags) {
        const hasAny = option.conditions.excludedTags.some(t => tags.includes(t));
        if (hasAny) return false;
      }

      // Check minimum rapport
      if (option.conditions.minRapport !== undefined) {
        if (rapport < option.conditions.minRapport) return false;
      }

      return true;
    });
  }
};
