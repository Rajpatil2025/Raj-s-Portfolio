  document.addEventListener('DOMContentLoaded', function(){
    var panel = document.getElementById('hero-panel');
    if(panel){
      function makeSpec(text, top, left){
        var el = document.createElement('div');
        el.className = 'spec';
        el.style.top = top;
        el.style.left = left;
        el.innerHTML = '<span class="leader"></span>' + text;
        panel.appendChild(el);
        return el;
      }
      var specs = [
        makeSpec('#16213E', '-14px', '-96px'),
        makeSpec('14px / 1.6', '38%', 'calc(100% + 12px)'),
        makeSpec('open_to_work: true', 'calc(100% + 10px)', '20%')
      ];
      setTimeout(function(){
        specs.forEach(function(s, i){
          setTimeout(function(){ s.classList.add('in'); }, i * 220);
        });
      }, 500);
    }

    // Mobile nav toggle
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    if(toggle && links){
      toggle.addEventListener('click', function(){
        var open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      links.querySelectorAll('a').forEach(function(a){
        a.addEventListener('click', function(){
          links.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Enquiry form
    var form = document.getElementById('enquiry-form');
    if(form){
      var status = document.getElementById('form-status');
      var submitBtn = document.getElementById('form-submit');

      function setErr(field, msg){
        document.getElementById('err-' + field).textContent = msg || '';
      }

      form.addEventListener('submit', function(e){
        e.preventDefault();
        var name = form.name.value.trim();
        var email = form.email.value.trim();
        var subject = form.subject.value.trim();
        var message = form.message.value.trim();
        var ok = true;
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        setErr('name'); setErr('email'); setErr('subject'); setErr('message');
        status.classList.remove('show', 'error');

        if(!name){ setErr('name', 'Enter your name'); ok = false; }
        if(!email){ setErr('email', 'Enter your email'); ok = false; }
        else if(!emailPattern.test(email)){ setErr('email', 'Enter a valid email'); ok = false; }
        if(!subject){ setErr('subject', 'Enter a subject'); ok = false; }
        if(!message){ setErr('message', 'Enter a message'); ok = false; }

        if(!ok) return;

        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;

        fetch('https://formspree.io/f/movwrnnj', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form)
        }).then(function(res){
          submitBtn.disabled = false;
          if(res.ok){
            submitBtn.textContent = 'Send enquiry →';
            status.textContent = 'Message sent — thanks, I\'ll reply soon.';
            status.classList.add('show');
            form.reset();
          } else {
            submitBtn.textContent = 'Send enquiry →';
            status.textContent = 'Something went wrong. Try again or email me directly.';
            status.classList.add('show', 'error');
          }
        }).catch(function(){
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send enquiry →';
          status.textContent = 'Network error. Try again or email me directly.';
          status.classList.add('show', 'error');
        });
      });
    }
  });
