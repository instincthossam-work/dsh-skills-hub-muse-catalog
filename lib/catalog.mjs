const STATUSES = new Set(['approved', 'candidate', 'reference']);

export function validateCatalog(catalog) {
  const errors = [];
  if (!catalog || !Array.isArray(catalog.sources)) return ['sources must be an array'];
  const ids = new Set();
  for (const source of catalog.sources) {
    for (const field of ['id','name','kind','owner','repo','url','license','version','description','domain','status']) {
      if (!source[field]) errors.push(`${source.id || 'unknown'}: missing ${field}`);
    }
    if (ids.has(source.id)) errors.push(`${source.id}: duplicate id`);
    ids.add(source.id);
    if (!STATUSES.has(source.status)) errors.push(`${source.id}: invalid status`);
    if (!catalog.domains?.includes(source.domain)) errors.push(`${source.id}: domain is not declared`);
    if (!Array.isArray(source.tags) || !source.tags.length) errors.push(`${source.id}: tags required`);
    if (!Array.isArray(source.risks) || !source.risks.length) errors.push(`${source.id}: risks required`);
    if (source.status === 'approved' && !/^[a-f0-9]{40}$/i.test(source.pinnedCommit || '')) {
      errors.push(`${source.id}: approved sources require a pinned 40-char commit`);
    }
  }
  for (const preset of catalog.presets || []) {
    for (const id of preset.sourceIds || []) {
      if (!ids.has(id)) errors.push(`${preset.id}: unknown source ${id}`);
    }
  }
  return errors;
}

export function filterSources(sources, { query = '', domain = 'all', status = 'all', kind = 'all' } = {}) {
  const q = query.trim().toLowerCase();
  return sources.filter((source) => {
    if (domain !== 'all' && source.domain !== domain) return false;
    if (status !== 'all' && source.status !== status) return false;
    if (kind !== 'all' && source.kind !== kind) return false;
    if (!q) return true;
    return [source.name, source.owner, source.repo, source.description, source.domain, ...source.tags]
      .join(' ').toLowerCase().includes(q);
  });
}

export function gateChecklist(source) {
  return [
    { id: 'license-verified', done: Boolean(source.license), label: 'License verified' },
    { id: 'skill-md-read', done: false, label: 'SKILL.md read in full' },
    { id: 'scripts-reviewed', done: false, label: 'Scripts reviewed' },
    { id: 'skillspector-scan', done: false, label: 'SkillSpector scan passed' },
    { id: 'context-budget', done: false, label: 'Context budget checked' },
    { id: 'pinned-commit', done: /^[a-f0-9]{40}$/i.test(source.pinnedCommit || ''), label: 'Exact commit pinned' },
  ];
}
