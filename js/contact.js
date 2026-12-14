/* [라이브러리] Flatpickr 희망 날짜 달력 */
flatpickr('#date', {
  locale: 'ko',
  minDate: 'today'
});

/* 문의 유형 자동 선택 */
if (location.search === '?type=gift') { /* 주소가 ?type=gift면 선물 상담 선택 */
  document.querySelector('#type-gift').checked = true;
}

/* 문의 폼 검증 */
const fields = document.querySelectorAll('.contact-form .field');
const email = document.querySelector('#email');
const emailField = document.querySelector('.email-field');
const submitBtn = document.querySelector('.submit-btn');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.close');

submitBtn.addEventListener('click', function () {
  let errorCount = 0;

  fields.forEach(function (field) {
    const input = field.querySelector('input, textarea'); /* 칸 안의 input 또는 textarea 찾기 */

    if (input.value === '') {
      field.classList.add('error');
      errorCount = errorCount + 1;
    } else {
      field.classList.remove('error');
    }
  });

  if (/\S+@\S+\.\S+/.test(email.value) === false) { /* 이메일 형식(@와 . 포함) 검사 */
    emailField.classList.add('error');
    errorCount = errorCount + 1;
  }

  if (errorCount === 0) {
    modal.classList.add('open');
  }
});

/* 문의 완료 모달 */
closeBtn.addEventListener('click', function () {
  modal.classList.remove('open');
});
