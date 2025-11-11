
(function(){
  const cpf = document.getElementById('cpf');
  const tel = document.getElementById('telefone');
  const cep = document.getElementById('cep');
  const form = document.getElementById('form-cadastro');
  const msg = document.getElementById('msg-form');

  function setCursor(el, pos){ try{ el.setSelectionRange(pos, pos); }catch(e){} }

  function maskCPF(v){
    v = v.replace(/\D/g,'');
    v = v.slice(0,11);
    let out = '';
    if(v.length>0) out = v.slice(0,3);
    if(v.length>3) out += '.'+v.slice(3,6);
    if(v.length>6) out += '.'+v.slice(6,9);
    if(v.length>9) out += '-'+v.slice(9,11);
    return out;
  }

  function maskTel(v){
    v = v.replace(/\D/g,'');
    v = v.slice(0,11);
    if(v.length <= 10){
      return v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3').trim();
    }
    return v.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3').trim();
  }

  function maskCEP(v){
    v = v.replace(/\D/g,'');
    v = v.slice(0,8);
    if(v.length > 5){ return v.replace(/(\d{5})(\d{0,3})/,'$1-$2'); }
    return v;
  }

  function attachMask(el, fn){
    if(!el) return;
    el.addEventListener('input', ()=>{
      const start = el.selectionStart || el.value.length;
      const before = el.value;
      el.value = fn(el.value);
      if(document.activeElement === el){
        const delta = el.value.length - before.length;
        setCursor(el, Math.max(0, start + delta));
      }
    });
  }

  attachMask(cpf, maskCPF);
  attachMask(tel, maskTel);
  attachMask(cep, maskCEP);

  form?.addEventListener('submit', (e)=>{
    if(!form.checkValidity()){
      e.preventDefault();
      form.reportValidity();
      msg.textContent = 'Por favor, corrija os campos destacados.';
      msg.className = 'error';
    }else{
      e.preventDefault();
      msg.textContent = 'Cadastro enviado com sucesso! (simulação)';
      msg.className = 'help';
      form.reset();
    }
  });
})();
