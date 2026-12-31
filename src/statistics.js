export function randomNormal(mean, standardDeviation, count = 10) {
  const values = [];
  while (values.length < count) {
    const u1 = Math.max(Math.random(), Number.EPSILON);
    const u2 = Math.random();
    const radius = Math.sqrt(-2 * Math.log(u1));
    values.push(mean + standardDeviation * radius * Math.cos(2 * Math.PI * u2));
    if (values.length < count) {
      values.push(mean + standardDeviation * radius * Math.sin(2 * Math.PI * u2));
    }
  }
  return values;
}

export function createStandardNormalSamples(groupCount = 3, sampleCount = 10) {
  return Array.from({ length: groupCount }, () => randomNormal(0, 1, sampleCount));
}

export function groupsFromSamples(means, spread, standardSamples) {
  return means.map((mean, index) => ({
    name: ["A", "B", "C"][index],
    values: standardSamples[index].map(z => mean + z * spread)
  }));
}

export function oneWayAnova(groups) {
  const all = groups.flatMap(group => group.values);
  const grandMean = all.reduce((sum, value) => sum + value, 0) / all.length;
  const k = groups.length;
  const n = all.length;
  const groupMeans = groups.map(group =>
    group.values.reduce((sum, value) => sum + value, 0) / group.values.length
  );
  const ssBetween = groups.reduce((sum, group, index) =>
    sum + group.values.length * (groupMeans[index] - grandMean) ** 2, 0
  );
  const ssWithin = groups.reduce((sum, group, index) =>
    sum + group.values.reduce((inner, value) =>
      inner + (value - groupMeans[index]) ** 2, 0
    ), 0
  );
  const dfBetween = k - 1;
  const dfWithin = n - k;
  const msBetween = ssBetween / dfBetween;
  const msWithin = ssWithin / dfWithin;
  return {
    grandMean, groupMeans, ssBetween, ssWithin,
    dfBetween, dfWithin, msBetween, msWithin,
    f: msWithin <= Number.EPSILON ? (msBetween === 0 ? 0 : Infinity) : msBetween / msWithin
  };
}

export function fToSeparation(f) {
  if (!Number.isFinite(f)) return 1;
  return Math.max(0, Math.min(1, Math.log1p(Math.max(0, f)) / Math.log(101)));
}