/* 재료 낙하 */
fall('.lemon-01', 0, 1.45, -24, -353.044, -12, 200, 190.93);
fall('.orange-01', 1.3, 1.53, 24, -646.857, 10, 200, 195.14);
fall('.leaf-01', 2.6, 1.61, -24, -350.689, -12, 200, 198.01);
fall('.orange-02', 2.7, 1.75, -65, -389.626, -65, 65.88, 70);
fall('.orange-03', 2.765, 1.83, 55, -404.306, 55, 70, 60.17);
fall('.peel-01', 2.83, 1.91, -65, -543.319, -65, 100, 91.61);
fall('.peel-02', 2.895, 1.75, 55, -568.413, 55, 70, 51.6);
fall('.leaf-02', 2.96, 1.83, -65, -354.489, -65, 70, 60.45);
fall('.leaf-03', 3.025, 1.91, 55, -403.169, 55, 70, 58.41);
fall('.seed-01', 3.09, 1.75, -65, -127.835, -65, 51.5, 36);
fall('.peel-03', 3.155, 1.83, 55, -387.25, 55, 64, 48);
fall('.orange-04', 3.22, 1.91, -65, -593.463, -65, 70, 54.09);

/* [라이브러리] GSAP 설명 등장 */
tl.fromTo('.note-bergamot', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 0.25);
tl.fromTo('.note-orange', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 1.55);
tl.fromTo('.note-leaf', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 2.85);

/* 모션 줄이기 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

if (reduce.matches) {
  tl.progress(1);
}
