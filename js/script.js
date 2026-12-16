/* 햄버거 메뉴 */
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');

menuBtn.addEventListener('click', function () {
  gnb.classList.toggle('open');

  if (gnb.classList.contains('open')) {
    menuBtn.textContent = '✕';
  } else {
    menuBtn.textContent = '☰';
  }
});

const gnbLinks = document.querySelectorAll('.gnb a');

gnbLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    gnb.classList.remove('open');
    menuBtn.textContent = '☰';
  });
});

/* 다크 모드 */
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

function toggleTheme() {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    themeBtn.textContent = '다크 모드 끄기';
  } else {
    themeBtn.textContent = '다크 모드 켜기';
  }
}

themeBtn.addEventListener('click', toggleTheme); // 클릭할 때 toggleTheme 실행 (뒤에 ()를 붙이면 페이지가 열리자마자 실행되므로 이름만 씀)
