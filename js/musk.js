/* 재료 낙하 */
fall('.cotton-01', 0, 1.45, -24, -345.213, -12, 200, 196.92);
fall('.flower-01', 1.3, 1.53, 24, -341.355, 10, 176.29, 200);
fall('.moss-01', 2.6, 1.61, -24, -552.327, -12, 127.84, 130);
fall('.bark-01', 2.7, 1.75, -65, -414.018, -65, 92.2, 100);
fall('.cotton-02', 2.765, 1.83, 55, -656.189, 55, 195, 197);
fall('.bark-02', 2.83, 1.91, -65, -408.236, -65, 70, 66.04);
fall('.herb-01', 2.895, 1.75, 55, -355.682, 55, 68.13, 70);
fall('.herb-02', 2.96, 1.83, -65, -377.996, -65, 58.5, 71);
fall('.flower-02', 3.025, 1.91, 55, -147.027, 55, 57.5, 58.5);
fall('.flower-03', 3.09, 1.75, -65, -588.518, -65, 57, 54);
fall('.moss-02', 3.155, 1.83, 55, -592.941, 55, 70, 61.14);
fall('.bark-03', 3.22, 1.91, -65, -522.821, -65, 65.5, 58.5);

/* [라이브러리] GSAP 설명 등장 */
tl.fromTo('.note-musk', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 0.25);
tl.fromTo('.note-white', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 1.55);
tl.fromTo('.note-trail', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 2.85);

/* 모션 줄이기 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

if (reduce.matches) {
  tl.progress(1);
}
