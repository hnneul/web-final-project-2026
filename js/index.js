/* [라이브러리] GSAP 부드러운 스크롤 */
gsap.registerPlugin(ScrollToPlugin);

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault(); /* 링크의 바로 이동을 막고 GSAP으로 스크롤 */
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: link.getAttribute('href'), offsetY: 88 }, /* 링크의 href 값(#oneday 등) 위치로, 고정 헤더 높이만큼 덜 내려감 */
      ease: 'power2.out'
    });
  });
});
