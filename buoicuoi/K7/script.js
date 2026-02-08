document.addEventListener('DOMContentLoaded', () => {
  const parallaxBg = document.getElementById('parallax-bg');

  // Kiểm tra xem element có tồn tại không
  if (!parallaxBg) return;

  window.addEventListener('scroll', () => {
    // Lấy vị trí cuộn hiện tại
    const scrolled = window.scrollY;

    // Tốc độ parallax: càng nhỏ càng chậm (0.2–0.8 thường đẹp)
    const speed = 0.5;

    // Di chuyển theo trục Y
    parallaxBg.style.transform = `translateY(${scrolled * speed}px)`;

    // (Tùy chọn) Thêm hiệu ứng mờ nhẹ khi cuộn xuống
    // const opacity = 1 - (scrolled / 800) * 0.4;
    // parallaxBg.style.opacity = Math.max(opacity, 0.6);
  });
});