document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bmiForm');
  const weightInput = document.getElementById('weight');
  const heightInput = document.getElementById('height');
  const resultBox = document.getElementById('result');
  const bmiValueEl = document.getElementById('bmiValue');
  const bmiCategoryEl = document.getElementById('bmiCategory');
  const resetBtn = document.getElementById('resetBtn');

  function calculateBMI() {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    // Kiểm tra dữ liệu hợp lệ
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
      alert('Vui lòng nhập cân nặng và chiều cao hợp lệ!');
      return;
    }

    // Tính BMI = cân nặng (kg) / (chiều cao (m))^2
    const bmi = weight / (height * height);
    const bmiRounded = bmi.toFixed(2);

    // Phân loại theo WHO
    let category = '';
    let categoryClass = '';

    if (bmi < 18.5) {
      category = 'Thiếu cân (Underweight)';
      categoryClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Bình thường (Normal weight)';
      categoryClass = 'normal';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Thừa cân (Overweight)';
      categoryClass = 'overweight';
    } else {
      category = 'Béo phì (Obesity)';
      categoryClass = 'obese';
    }

    // Hiển thị kết quả
    bmiValueEl.textContent = `Chỉ số BMI: ${bmiRounded}`;
    bmiCategoryEl.textContent = `Phân loại: ${category}`;
    bmiCategoryEl.className = categoryClass;

    resultBox.style.display = 'block';
  }

  // Xử lý submit form
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateBMI();
  });

  // Reset form
  resetBtn.addEventListener('click', () => {
    form.reset();
    resultBox.style.display = 'none';
    weightInput.focus();
  });
});