const modal = document.querySelector('dialog')
const form = document.querySelector('form')
const date = form.elements.day
const result = document.querySelector('output')
const now = new Date()
now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
date.min = now.toISOString().slice(0, 10)

document.querySelectorAll('[data-book]').forEach(button => {
  button.onclick = () => {
    form.hidden = false
    result.textContent = ''
    modal.showModal()
  }
})
document.querySelector('.close').onclick = () => modal.close()
date.oninput = () => date.setCustomValidity('')
form.onsubmit = event => {
  event.preventDefault()
  const day = date.valueAsDate.getUTCDay()
  if (form.dataset.closed.includes(String(day))) {
    date.setCustomValidity('Dia de encerramento. Escolha outra data.')
    return date.reportValidity()
  }
  form.hidden = true
  result.textContent = 'Simulação concluída • ' + form.elements.kind.value + ' · ' +
    date.value.split('-').reverse().join('/') + ' · ' + form.elements.hour.value +
    '. Nenhuma reserva foi enviada.'
}

