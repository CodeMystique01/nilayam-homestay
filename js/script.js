// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Close mobile menu after clicking a link
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Booking form -> opens email / whatsapp with details prefilled
const form = document.getElementById('bookingForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const checkin = form.checkin.value;
  const checkout = form.checkout.value;
  const guests = form.guests.value;
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();

  if (!name || !checkin || !checkout) {
    note.textContent = 'Please add your name and both dates.';
    note.className = 'form-note err';
    return;
  }

  if (checkout <= checkin) {
    note.textContent = 'Check-out must be after check-in.';
    note.className = 'form-note err';
    return;
  }

  const lines = [
    `New enquiry for Nilayam Homestay`,
    `Name: ${name}`,
    `Check-in: ${checkin}`,
    `Check-out: ${checkout}`,
    `Guests: ${guests}`,
    phone ? `Phone: ${phone}` : '',
    message ? `Notes: ${message}` : '',
  ].filter(Boolean);

  const body = encodeURIComponent(lines.join('\n'));
  const subject = encodeURIComponent(`Booking enquiry — ${name} (${checkin} to ${checkout})`);

  // Update this address to your booking inbox
  window.location.href = `mailto:manishaastu@gmail.com?subject=${subject}&body=${body}`;

  note.textContent = 'Opening your email app to send the enquiry…';
  note.className = 'form-note ok';
  form.reset();
});

// Subtle reveal on scroll
const revealEls = document.querySelectorAll('.highlight, .exp-card, .gallery-item, .stat, .rule, .fac-col');
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  io.observe(el);
});
