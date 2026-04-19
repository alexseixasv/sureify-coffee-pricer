import { describe, expect, it } from 'vitest';
import { createPricer } from './pricer';

describe('createPricer', () => {
  it('provides the latest price given the options selected so far', () => {
    // starting a coffee order
    const pricer = createPricer();

    // set the default options
    pricer('size', 'small');
    const defaultPrice = pricer('creamer', 'none');
    expect(defaultPrice).toBe(1.00);

    // user selects dairy creamer
    const priceAfterFirstSelection = pricer('creamer', 'dairy');
    expect(priceAfterFirstSelection).toBe(1.25);

    // user selects non-dairy creamer
    const priceAfterSecondSelection = pricer('creamer', 'non-dairy');
    expect(priceAfterSecondSelection).toBe(1.50);

    // user selects large
    const priceAfterThirdSelection = pricer('size', 'large');
    expect(priceAfterThirdSelection).toBe(2.50);
  });

  it('updates the total when size is changed several times', () => {
    const pricer = createPricer();

    pricer('creamer', 'none');
    expect(pricer('size', 'medium')).toBe(1.5);
    expect(pricer('size', 'large')).toBe(2.0);
    expect(pricer('size', 'small')).toBe(1.0);
  });

  it('updates the total when creamer is changed several times', () => {
    const pricer = createPricer();

    pricer('size', 'large');
    expect(pricer('creamer', 'dairy')).toBe(2.25);
    expect(pricer('creamer', 'none')).toBe(2.0);
    expect(pricer('creamer', 'non-dairy')).toBe(2.5);
  });

  it('does not share state between pricer instances', () => {
    const first = createPricer();
    const second = createPricer();

    first('size', 'large');
    second('size', 'small');

    expect(first('creamer', 'none')).toBe(2.0);
    expect(second('creamer', 'none')).toBe(1.0);
  });
});