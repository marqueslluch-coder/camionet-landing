/* ============================================================
   CAMIONET — Landing page interactivity
   ============================================================ */

// ---- Configuración: URLs de los canales de WhatsApp ----
  const WHATSAPP_URL_EMPRESARIO = 'https://whatsapp.com/channel/0029Vb8onFcADTOLtlHBlZ0K';
  const WHATSAPP_URL_TRANSPORTISTA = 'https://whatsapp.com/channel/0029VbDGWqgJuyA8WrkCIT2w';

  // ---- Hero CTA: smooth scroll to form ----
  document.getElementById('heroCta').addEventListener('click', function(e){
    e.preventDefault();
    var formEl = document.getElementById('formulario');
    var headerOffset = 90;
    var targetY = formEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;
    window.scrollTo({ top: targetY, left: 0, behavior: 'smooth' });
  });

  // ---- Header on scroll ----
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    updateJourneyDot();
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Journey dot follows scroll progress within the journey section ----
  const journey = document.getElementById('journey');
  const journeyDot = document.getElementById('journeyDot');
  function updateJourneyDot(){
    const rect = journey.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height;
    let progress = (vh * 0.5 - rect.top) / total;
    progress = Math.min(1, Math.max(0, progress));
    journeyDot.style.top = (progress * total) + 'px';
  }
  updateJourneyDot();

  // ---- Scroll reveal ----
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

  // ---- Profile selector ----
  const optEmpresario = document.getElementById('optEmpresario');
  const optTransportista = document.getElementById('optTransportista');
  const companyField = document.getElementById('companyField');
  const nameInput = document.getElementById('nameInput');
  const submitBtn = document.getElementById('submitBtn');
  let selectedProfile = null;

  function selectProfile(profile){
    selectedProfile = profile;
    optEmpresario.classList.toggle('active', profile === 'empresario');
    optTransportista.classList.toggle('active', profile === 'transportista');
    optEmpresario.querySelector('input').checked = profile === 'empresario';
    optTransportista.querySelector('input').checked = profile === 'transportista';
    companyField.classList.toggle('show', profile === 'empresario');
    validateForm();
  }
  optEmpresario.addEventListener('click', (e) => { e.preventDefault(); selectProfile('empresario'); });
  optTransportista.addEventListener('click', (e) => { e.preventDefault(); selectProfile('transportista'); });

  function validateForm(){
    const nameOk = nameInput.value.trim().length > 1;
    submitBtn.disabled = !(nameOk && selectedProfile);
  }
  nameInput.addEventListener('input', validateForm);

  // ---- Submit ----
  const form = document.getElementById('joinForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (submitBtn.disabled || submitBtn.classList.contains('loading')) return;

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    const destination = selectedProfile === 'empresario'
      ? WHATSAPP_URL_EMPRESARIO
      : WHATSAPP_URL_TRANSPORTISTA;

    setTimeout(() => {
      window.location.href = destination;
    }, 650);
  });

  // ---- Legal / privacy placeholders ----
  document.getElementById('legalLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Aviso legal — añade aquí el texto legal de Camionet.');
  });
  document.getElementById('privacyLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Política de privacidad — añade aquí el texto de privacidad de Camionet.');
  });