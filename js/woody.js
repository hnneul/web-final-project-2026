/* 재료 낙하 */
fall('.wood-01', 0, 1.45, -24, -352.263, -12, 199.18, 200);
fall('.driftwood-01', 1.3, 1.53, 24, -336.954, 10, 164.49, 200);
fall('.vetiver-01', 2.6, 1.61, -24, -641.622, -12, 198.27, 200);
fall('.sandalwood-01', 2.7, 1.75, -65, -409.221, -65, 95.42, 100);
fall('.sandalwood-02', 2.765, 1.83, 55, -502.129, 55, 93.1, 100);
fall('.cardamom-01', 2.83, 1.91, -65, -151.107, -65, 64, 62);
fall('.cardamom-02', 2.895, 1.75, 55, -588.186, 55, 64, 35.5);
fall('.cardamom-03', 2.96, 1.83, -65, -347.085, -65, 55.5, 46);
fall('.chip-01', 3.025, 1.91, 55, -421.996, 55, 58.53, 70);
fall('.chip-02', 3.09, 1.75, -65, -560.443, -65, 57.27, 70);
fall('.cardamom-04', 3.155, 1.83, 55, -515.156, 55, 61, 52);
fall('.chip-03', 3.22, 1.91, -65, -420.9, -65, 70, 65.55);

/* [라이브러리] GSAP 설명 등장 */
tl.fromTo('.note-cedar', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 0.25);
tl.fromTo('.note-sandal', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 1.55);
tl.fromTo('.note-vetiver', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.65 }, 2.85);

/* 모션 줄이기 */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)'); /* 기기에서 '동작 줄이기'를 켰는지 확인 */

if (reduce.matches) {
  tl.progress(1); /* 모션 없이 마지막 화면을 바로 보여줌 */
}
