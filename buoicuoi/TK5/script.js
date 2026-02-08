document.addEventListener('DOMContentLoaded', () => {
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      
      // Toggle class active cho item hiện tại
      item.classList.toggle('active');
      
      // (Tùy chọn) Nếu muốn chỉ mở một accordion tại một thời điểm,
      // uncomment đoạn code dưới đây:
      /*
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      */
    });
  });
});