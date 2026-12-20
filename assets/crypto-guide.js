(() => {
  const guide = document.querySelector('#cryptography');
  const forms = [...guide.querySelectorAll('.cg-filters')];
  const rows = [...guide.querySelectorAll('tbody tr')];
  const normalize = value => value.toLowerCase().replace(/[\s-]/g, '');
  function update(form) {
    const fields = [...form.querySelectorAll('input,select')];
    const [query, category, edition] = fields.map(field => field.value);
    for (const other of forms) {
      if (form !== other) other.querySelectorAll('input,select').forEach((el,i) => el.value = fields[i].value);
    }
    let count = 0;
    for (const row of rows) {
      row.hidden = (category && category !== row.dataset.category) ||
        (edition === 'community' && row.dataset.edition === 'enterprise') ||
        !normalize(row.textContent).includes(normalize(query));
      if (!row.hidden) count++;
    }
    guide.querySelector('output').textContent = count + ' / ' + rows.length;
    guide.querySelector('.cg-empty').hidden = count > 0;
  }
  for (const form of forms) {
    form.addEventListener('input', () => update(form));
    form.querySelector('button').onclick = () => {
      form.querySelectorAll('input,select').forEach(field => field.value = '');
      update(form);
    };
  }
  guide.querySelector('.cg-print').onclick = () => {
    document.body.classList.add('cg-printing');
    try { window.print(); } finally { document.body.classList.remove('cg-printing'); }
  };
})();
