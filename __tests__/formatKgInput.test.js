import formatKgInput from '../src/helpers/formatKgInput';

describe('formatKgInput', () => {
  it('formats the decimal comma and accepts exactly 100 kg', () => {
    expect(formatKgInput('100000')).toBe('100,000');
    expect(formatKgInput('100,000')).toBe('100,000');
  });

  it('rejects values above 100 kg without changing decimal formatting', () => {
    expect(formatKgInput('100001')).toBeNull();
    expect(formatKgInput('99999')).toBe('99,999');
  });
});
