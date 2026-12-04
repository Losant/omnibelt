import round from './round.js';

describe('round', () => {
  it('rounds numbers to the specified precision', () => {
    expect(round(2, 4.006)).toBe(4.01);
    expect(round(1, 4.006)).toBe(4.0);
    expect(round(0, 4.006)).toBe(4);
    expect(round(0, 4.5)).toBe(5);
  });

  it('is curried with precision first and number second', () => {
    const roundToTwoPlaces = round(2);

    expect(roundToTwoPlaces(4.006)).toBe(4.01);
    expect(roundToTwoPlaces(1.234)).toBe(1.23);
    expect(roundToTwoPlaces(9.999)).toBe(10);
  });

  it('supports negative precision', () => {
    expect(round(-1, 4060)).toBe(4060);
    expect(round(-2, 4120)).toBe(4100);
    expect(round(-3, 4500)).toBe(5000);
  });

  it('handles negative numbers', () => {
    expect(round(2, -4.006)).toBe(-4.01);
    expect(round(0, -4.5)).toBe(-4); // Lodash round uses Math.round behavior / half up
  });
});
