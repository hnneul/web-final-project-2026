/* [라이브러리] GSAP 재료 낙하 */
const tl = gsap.timeline();

gsap.set('.item', { opacity: 0 });

function fall(item, start, time, x, y, rotation, width, height) {
  const xp = x / width * 100;
  const yp = y / height * 100;
  const dip = -18 / height * 100;

  tl.to(item, {
    duration: time,
    keyframes: {
      '0%': { opacity: 0, xPercent: xp, yPercent: yp, rotation: rotation },
      '18%': { opacity: 1, xPercent: xp * -0.35, yPercent: yp * 0.8, rotation: rotation * -0.35 },
      '70%': { xPercent: xp * 0.18, yPercent: dip, rotation: rotation * 0.14 },
      '100%': { xPercent: 0, yPercent: 0, rotation: 0 },
      ease: 'power2.out',
      easeEach: 'none'
    }
  }, start);
}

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
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

if (reduce.matches) {
  tl.progress(1);
}
