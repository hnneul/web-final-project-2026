/* 향 공통 모션: tl과 fall()은 뒤에 불러오는 향별 js 파일에서 함께 사용 */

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
