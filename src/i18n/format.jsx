import { Fragment } from 'react';

// Ganti placeholder {nama} dengan nilai dari vars.
export function format(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) => (
    key in vars ? String(vars[key]) : match
  ));
}

// Render teks dengan penanda **tebal** menjadi <strong>, tanpa HTML mentah.
// strongClassName dipakai kalau bagian tebalnya perlu gaya khusus.
export function rich(template, vars = {}, strongClassName) {
  const text = format(template, vars);
  return text.split('**').map((part, index) => (
    index % 2 === 1
      ? <strong className={strongClassName} key={index}>{part}</strong>
      : <Fragment key={index}>{part}</Fragment>
  ));
}
