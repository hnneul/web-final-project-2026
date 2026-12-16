/* 재료 낙하 */
fall('.rose-01', 0, 1.45, -24, -267, -12, 190, 185);
fall('.jasmine', 1.3, 1.53, 24, -283, 10, 190, 205);
fall('.rose-02', 2.6, 1.61, -24, -550, -12, 190, 187);
fall('.petal-01', 2.7, 1.75, 55, -326, 55, 62, 60);
fall('.petal-02', 2.765, 1.83, -65, -376, -65, 68, 55);
fall('.petal-03', 2.83, 1.91, 55, -434, 55, 65, 60);
fall('.petal-04', 2.895, 1.75, -65, -497, -65, 62, 62);
fall('.petal-05', 2.96, 1.83, 55, -326, 55, 65, 55);
fall('.petal-06', 3.025, 1.91, -65, -371, -65, 58, 48);
fall('.petal-07', 3.09, 1.75, 55, -507, 55, 58, 53);
fall('.petal-08', 3.155, 1.83, -65, -547, -65, 60, 49);
fall('.petal-09', 3.22, 1.91, 55, -553, 55, 55, 46);
fall('.petal-10', 3.285, 1.75, -65, -115, -65, 50, 47);

/* [라이브러리] GSAP 설명 등장 */
tl.fromTo('.note-rose', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 0.25);
tl.fromTo('.note-jasmine', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 1.55);
tl.fromTo('.note-petal', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 2.85);

/* 모션 줄이기 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)'); /* 기기에서 '동작 줄이기'를 켰는지 확인 */

if (reduce.matches) {
  tl.progress(1); /* 모션 없이 마지막 화면을 바로 보여줌 */
}
