// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menuBtn');
  const links = document.getElementById('mobileLinks');
  btn?.addEventListener('click', () => {
    links.hidden = !links.hidden;
  });

  // FAQ accordion single-open (optional)
  document.querySelectorAll('#faq details').forEach((d) => {
    d.addEventListener('toggle', () => {
      if (d.open) {
        document.querySelectorAll('#faq details').forEach((o) => {
          if (o !== d) o.open = false;
        });
      }
    });
  });

  // Booking form (Formspree example)
  const form = document.getElementById('bookingForm');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    try {
      const res = await fetch('https://formspree.io/f/yourFormId', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed');
      alert("Thanks! We'll confirm your appointment shortly.");
      form.reset();
    } catch (err) {
      alert('Something went wrong. Try again or call us.');
    } finally {
      submitBtn.disabled = false;
    }
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});