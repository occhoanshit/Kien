// script.js - hiệu ứng chuyển mượt & handlers
document.addEventListener('DOMContentLoaded', () => {
  // cập nhật năm tự động
  const y = new Date().getFullYear();
  document.getElementById('year')?.textContent = y;
  document.getElementById('year-2')?.textContent = y;
  document.getElementById('year-3')?.textContent = y;

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
    });
  });

  // simple mobile menu toggle
  const toggleButtons = document.querySelectorAll('.menu-toggle');
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      if(!nav) return;
      nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
    });
  });

  // tiny intersection observer for reveal
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting) e.target.classList.add('reveal');
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.feature, .card, .about-avatar').forEach(el => obs.observe(el));
});

// demo submit handler (không gửi server)
function submitContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message){ alert('Vui lòng điền đủ thông tin.'); return; }
  // chỉ demo: hiển thị thông báo success
  alert('Cảm ơn ' + name + '! Tin nhắn đã được ghi nhận (demo). Mình sẽ liên hệ qua email: ' + email);
  e.target.reset();
}
