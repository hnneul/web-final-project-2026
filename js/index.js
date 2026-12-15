/* [라이브러리] GSAP 부드러운 스크롤 */
gsap.registerPlugin(ScrollToPlugin);

const links = document.querySelectorAll('.gnb a, .hero .btn');

links.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault(); /* 링크의 바로 이동을 막고 GSAP으로 스크롤 */
    gsap.to(window, {
      duration: 1,
      scrollTo: link.getAttribute('href'),
      ease: 'power2.out'
    });
  });
});
