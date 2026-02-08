document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const errorMessage = document.getElementById('passwordError');
  const successMessage = document.getElementById('successMessage');

  // Hàm kiểm tra hai mật khẩu có khớp nhau không
  function checkPasswordMatch() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (confirmPassword === '') {
      errorMessage.textContent = '';
      return true;
    }

    if (password !== confirmPassword) {
      errorMessage.textContent = 'Mật khẩu xác nhận không khớp!';
      return false;
    } else {
      errorMessage.textContent = '';
      return true;
    }
  }

  // Kiểm tra mỗi khi người dùng nhập vào confirm password
  confirmPasswordInput.addEventListener('input', checkPasswordMatch);

  // (Tùy chọn) Kiểm tra khi người dùng nhập lại password
  passwordInput.addEventListener('input', () => {
    if (confirmPasswordInput.value !== '') {
      checkPasswordMatch();
    }
  });

  // Xử lý submit form
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Ngăn submit mặc định để kiểm tra

    const isMatch = checkPasswordMatch();

    if (isMatch) {
      // Ở đây có thể gửi dữ liệu thật (fetch, axios, form submit thật)
      // Nhưng vì đây là bài tập client-side, ta chỉ giả lập thành công
      successMessage.style.display = 'block';
      form.reset(); // Xóa form sau khi thành công
      errorMessage.textContent = '';

      // Ẩn thông báo thành công sau 4 giây (tùy chọn)
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 4000);
    } else {
      // Focus vào trường confirm password khi lỗi
      confirmPasswordInput.focus();
    }
  });
});