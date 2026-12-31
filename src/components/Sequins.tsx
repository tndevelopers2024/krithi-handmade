/** A few gold sequins turning slowly in 3D behind the hero. Decoration only. */
// left %, top %, size px, seconds per turn
const sequins = [[2, 24, 16, 11], [6, 66, 9, 8], [33, 14, 8, 9], [47, 30, 13, 13], [55, 12, 7, 7], [58, 46, 9, 10], [96, 20, 14, 12], [98, 58, 8, 9], [3, 90, 12, 14], [95, 88, 17, 15]];

export function Sequins() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {sequins.map(([x, y, size, t], n) => (
        <span key={n} className="sequin" style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDuration: `${t}s`, animationDelay: `-${n * 1.7}s` }} />
      ))}
    </div>
  );
}
