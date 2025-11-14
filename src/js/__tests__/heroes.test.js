import { sortHeroesByHealth } from '../heroes';

describe('sortHeroesByHealth', () => {
  test('should sort heroes by health in descending order', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(expected);
  });

  test('should handle single hero', () => {
    const heroes = [{ name: 'маг', health: 100 }];
    expect(sortHeroesByHealth(heroes)).toEqual([{ name: 'маг', health: 100 }]);
  });

  test('should handle heroes with same health', () => {
    const heroes = [
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
      { name: 'герой3', health: 100 },
    ];

    const expected = [
      { name: 'герой3', health: 100 },
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(expected);
  });

  test('should handle negative health values', () => {
    const heroes = [
      { name: 'мертвый', health: -10 },
      { name: 'раненый', health: 30 },
      { name: 'здоровый', health: 100 },
    ];

    const expected = [
      { name: 'здоровый', health: 100 },
      { name: 'раненый', health: 30 },
      { name: 'мертвый', health: -10 },
    ];

    expect(sortHeroesByHealth(heroes)).toEqual(expected);
  });
});