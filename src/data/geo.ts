import polygonClipping from 'polygon-clipping';

/**
 * Крым — украинский. В данных он числится частью России: переносим его полигон к Украине
 * и СКЛЕИВАЕМ с материком (через небольшой «перешеек» у Перекопа), чтобы получился один контур —
 * без шва и без линии между Крымом и Украиной.
 * Меняет переданный массив features на месте.
 */
export function mergeCrimea(features: any[]) {
  const ru = features.find(f => f.properties.name === 'Russia');
  const ua = features.find(f => f.properties.name === 'Ukraine');
  if (!ru || !ua || ru.geometry.type !== 'MultiPolygon') return;
  const inCrimea = (poly: any) => poly[0].every((p: number[]) => p[0] > 32 && p[0] < 37.5 && p[1] > 44 && p[1] < 46.5);
  const crimea = ru.geometry.coordinates.filter(inCrimea);
  if (!crimea.length) return;
  ru.geometry.coordinates = ru.geometry.coordinates.filter((c: any) => !inCrimea(c));
  const bridge = [[[33.6, 45.95], [34.4, 45.95], [34.4, 46.3], [33.6, 46.3], [33.6, 45.95]]];
  const merged = polygonClipping.union(ua.geometry.coordinates as any, ...(crimea as any), bridge as any);
  // polygon-clipping отдаёт внешние кольца против часовой (GeoJSON), а d3-geo ждёт по часовой — разворачиваем,
  // иначе контур считается «всем миром, кроме Украины» и заливает море.
  const cw = merged.map((poly: any) => poly.map((ring: any) => ring.slice().reverse()));
  ua.geometry = { type: 'MultiPolygon', coordinates: cw };
}
