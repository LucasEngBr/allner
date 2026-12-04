'use strict';
const $ = id => document.getElementById(id);
const form = $('request-form');
let attempts = 0;
let pending = false;
const failFirst = new URLSearchParams(location.search).get('scenario') === 'retry';
function announce(message, error = false) {
  $('status').textContent = message;
  $('status').toggleAttribute('data-error', error);
}
function show(view) {
  for (const id of ['entry', 'review', 'success']) $(id).hidden = id !== view;
  for (const id of ['step-one', 'step-two']) $(id).removeAttribute('aria-current');
  if (view !== 'success') $(view === 'entry' ? 'step-one' : 'step-two').setAttribute('aria-current', 'step');
  announce('');
  const title = view === 'entry' ? 'step-title' : view === 'review' ? 'review-title' : 'success-title';
  $('flow').setAttribute('aria-labelledby', title);
  $(title).focus();
}
form.addEventListener('submit', event => {
  event.preventDefault();
  $('summary-name').textContent = $('customer').value;
  $('summary-contact').textContent = $('contact').value;
  $('summary-service').textContent = $('service').value;
  $('confirm').textContent = 'Finalizar pedido simulado';
  show('review');
});
$('edit').addEventListener('click', () => { if (!pending) show('entry'); });
$('confirm').addEventListener('click', async () => {
  if (pending) return;
  pending = true;
  attempts += 1;
  $('confirm').disabled = $('edit').disabled = true;
  $('review').setAttribute('aria-busy', 'true');
  announce('Finalizando a simulação. Aguarde…');
  await new Promise(resolve => setTimeout(resolve, 1800));
  pending = false;
  $('confirm').disabled = $('edit').disabled = false;
  $('review').removeAttribute('aria-busy');
  if (failFirst && attempts === 1) {
    $('confirm').textContent = 'Tentar novamente';
    announce('Não foi possível concluir a simulação. Seus dados foram mantidos. Tente novamente ou edite o pedido.', true);
    $('confirm').focus();
  } else {
    show('success');
    announce('Simulação concluída. Nenhum agendamento real foi criado.');
  }
});
$('restart').addEventListener('click', () => {
  form.reset();
  attempts = 0;
  $('confirm').textContent = 'Finalizar pedido simulado';
  show('entry');
});
