// script.js - máscaras e validação amigável
function onlyDigits(value) { return value.replace(/\D/g, ''); }

function maskCPF(v) {
  const d = onlyDigits(v).slice(0,11);
  let out = '';
  if (d.length > 9) out = d.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, '$1.$2.$3-$4');
  else if (d.length > 6) out = d.replace(/(\d{3})(\d{3})(\d{0,3})/, '$1.$2.$3');
  else if (d.length > 3) out = d.replace(/(\d{3})(\d{0,3})/, '$1.$2');
  else out = d;
  return out;
}

function maskCEP(v) {
  const d = onlyDigits(v).slice(0,8);
  return d.length > 5 ? d.replace(/(\d{5})(\d{0,3})/, '$1-$2') : d;
}

function maskPhone(v) {
  const d = onlyDigits(v).slice(0,11);
  if (d.length <= 10) {
    // (11) 1234-5678
    return d
      .replace(/(\d{0,2})(\d{0,4})(\d{0,4}).*/, function(_,a,b,c){ 
        let r=''; if(a) r = '('+a; if(a.length===2) r+=') '; if(b) r+=b; if(b.length===4) r+='-'; if(c) r+=c; return r; 
      });
  } else {
    // (11) 91234-5678
    return d
      .replace(/(\d{0,2})(\d{0,5})(\d{0,4}).*/, function(_,a,b,c){ 
        let r=''; if(a) r = '('+a; if(a.length===2) r+=') '; if(b) r+=b; if(b.length===5) r+='-'; if(c) r+=c; return r; 
      });
  }
}

function applyMasks() {
  const cpf = document.getElementById('cpf');
  const cep = document.getElementById('cep');
  const tel = document.getElementById('telefone');
  if (cpf) cpf.addEventListener('input', e => { e.target.value = maskCPF(e.target.value); });
  if (cep) cep.addEventListener('input', e => { e.target.value = maskCEP(e.target.value); });
  if (tel) tel.addEventListener('input', e => { e.target.value = maskPhone(e.target.value); });
}

function enhanceValidation() {
  const form = document.getElementById('form-cadastro');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) {
      e.preventDefault();
      form.querySelectorAll(':invalid')[0]?.focus();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyMasks();
  enhanceValidation();
});
