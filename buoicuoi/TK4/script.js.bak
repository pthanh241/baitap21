document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.tab-button');
  
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // Xóa trạng thái active của tất cả button và content
      buttons.forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });

      // Thêm active cho button được click
      button.classList.add('active');

      // Hiển thị nội dung tương ứng
      const tabId = button.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });
});