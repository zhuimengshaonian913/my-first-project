const form = document.getElementById('signupForm');
const feedback = document.getElementById('feedback');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    feedback.textContent = '提交失败：请检查必填项或输入格式。';
    feedback.className = 'error';
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const name = formData.get('name');
  const major = formData.get('major');

  feedback.textContent = `提交成功：${name} 同学已报名 ${major}，请留意审核通知。`;
  feedback.className = 'success';
  form.reset();
});
