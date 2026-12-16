// Comportamentos de interface dos formulários (máscara de telefone e calendário em pt-BR).
// Usado pela página BIO e pelo mini chat de WhatsApp. A landing principal (index.astro) mantém sua própria cópia.
import flatpickr from 'flatpickr';
import { Portuguese } from 'flatpickr/dist/l10n/pt.js';
import 'flatpickr/dist/flatpickr.min.css';
import { normalizeBrDigits } from './forms.ts';

/** Aplica a máscara (11) 91234-5678 nos inputs [data-mask="phone"] dentro de `root`. */
export function initPhoneMasks(root: ParentNode = document) {
  root.querySelectorAll<HTMLInputElement>('[data-mask="phone"]').forEach((input) => {
    input.addEventListener('input', () => {
      let v = normalizeBrDigits(input.value);
      if (v.length > 10)      v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      else if (v.length > 6)  v = v.replace(/^(\d{2})(\d{4})(\d*)/, '($1) $2-$3');
      else if (v.length > 2)  v = v.replace(/^(\d{2})(\d*)/, '($1) $2');
      else if (v.length > 0)  v = v.replace(/^(\d*)/, '($1');
      input.value = v;
    });
  });
}

/** Inicia o flatpickr (dd/mm/aaaa, a partir de hoje) nos inputs [data-datepicker] dentro de `root`. */
export function initDatepickers(root: ParentNode = document) {
  const inputs = root.querySelectorAll<HTMLInputElement>('[data-datepicker]');
  if (!inputs.length) return;
  flatpickr.localize(Portuguese);
  flatpickr(inputs, {
    dateFormat: 'd/m/Y',
    minDate: 'today',
    disableMobile: false,
    allowInput: false,
  });
}
