(function() {
  "use strict";

  // smooth scroll with offset
  document.querySelectorAll('.nav-links a, .back-to-top').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href')?.substring(1);
      if (targetId) {
        const target = document.getElementById(targetId);
        if(target) window.scrollTo({ top: target.offsetTop - 75, behavior: 'smooth' });
      } else if (this.classList.contains('back-to-top')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  const toast = document.getElementById('liveToast');
  function showToast(msg) {
    toast.textContent = msg || 'Copied!';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }

  const copyEmail = document.getElementById('copyEmailBtn');
  if(copyEmail) {
    copyEmail.addEventListener('click', async () => {
      const email = "manenzhezwoitwaho@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyEmail.innerHTML = '<i class="fas fa-check"></i> Copied!';
        showToast('📧 Email copied');
        setTimeout(() => copyEmail.innerHTML = '<i class="far fa-copy"></i> Copy', 1800);
      } catch { prompt('Copy manually:', email); }
    });
  }

  const copyPhone = document.getElementById('copyPhoneBtn');
  if(copyPhone) {
    copyPhone.addEventListener('click', async () => {
      const phone = "+27764530745";
      try {
        await navigator.clipboard.writeText(phone);
        copyPhone.innerHTML = '<i class="fas fa-check"></i> Copied!';
        showToast('📞 Number copied');
        setTimeout(() => copyPhone.innerHTML = '<i class="far fa-copy"></i> number', 1800);
      } catch { prompt('Copy number:', '+27 76 453 0745'); }
    });
  }
  
  const fadeElements = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  fadeElements.forEach(el => observer.observe(el));
  
  window.addEventListener('load', () => {
    document.querySelectorAll('.fade-up').forEach(el => {
      if(el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('visible');
    });
  });

  const backBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backBtn.classList.add('show');
    else backBtn.classList.remove('show');
  });

  // external links security
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.target) link.target = '_blank';
    if (!link.rel) link.rel = 'noopener';
  });
})();