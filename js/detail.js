/* 향 공통 모션: tl, fall(), reduceMotion()은 뒤에 불러오는 향별 js 파일에서 함께 사용 */

/* [라이브러리] GSAP 재료 낙하 */
const tl = gsap.timeline();

/* fall(재료, 시작 시간, 걸리는 시간, 출발 x, 출발 y, 처음 각도, 재료 너비, 재료 높이) */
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

/* 모션 줄이기 */
function reduceMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)'); /* 기기에서 '동작 줄이기'를 켰는지 확인 */

  if (reduce.matches) {
    tl.progress(1); /* 모션 없이 마지막 화면을 바로 보여줌 */
  }
}
