import extractSpecialAttacks from '../destructuring';

test('should extract special attacks with description', () => {
  const character = {
    special: [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
    ],
  };

  const expected = [
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон',
    },
  ];

  expect(extractSpecialAttacks(character)).toEqual(expected);
});

test('should set default description when missing', () => {
  const character = {
    special: [
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
      },
    ],
  };

  const expected = [
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...',
      description: 'Описание недоступно',
    },
  ];

  expect(extractSpecialAttacks(character)).toEqual(expected);
});

test('should handle empty special attacks array', () => {
  const character = {
    special: [],
  };

  expect(extractSpecialAttacks(character)).toEqual([]);
});
