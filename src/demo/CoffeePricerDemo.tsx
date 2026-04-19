import { useMemo, useState } from 'react';
import { createPricer } from '../domain/coffee/pricer';
import './CoffeePricerDemo.css';

const SIZES = ['small', 'medium', 'large'] as const;
const CREAMERS = ['none', 'dairy', 'non-dairy'] as const;

const SIZE_LABELS: Record<(typeof SIZES)[number], string> = {
  small: 'Small',
  medium: 'Medium',
  large: 'Large',
};

const CREAMER_LABELS: Record<(typeof CREAMERS)[number], string> = {
  none: 'None',
  dairy: 'Dairy',
  'non-dairy': 'Non-Dairy',
};

export function CoffeePricerDemo() {
  const [size, setSize] = useState<(typeof SIZES)[number]>('small');
  const [creamer, setCreamer] = useState<(typeof CREAMERS)[number]>('none');

  const total = useMemo(() => {
    const pricer = createPricer();
    pricer('size', size);
    return pricer('creamer', creamer);
  }, [size, creamer]);

  return (
    <div className="coffee-demo">
      <section className="coffee-demo__card" aria-labelledby="coffee-demo-total-label">
        <div className="coffee-demo__total-section">
          <span id="coffee-demo-total-label" className="coffee-demo__total-label">
            Total
          </span>
          <span className="coffee-demo__total-value">{`$${total.toFixed(2)}`}</span>
        </div>

        <div className="coffee-demo__fields">
          <div className="coffee-demo__field">
            <label className="coffee-demo__field-label" htmlFor="coffee-size">
              Size
            </label>
            <select
              id="coffee-size"
              className="coffee-demo__select"
              value={size}
              onChange={(e) => setSize(e.target.value as (typeof SIZES)[number])}
            >
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  {SIZE_LABELS[s]}
                </option>
              ))}
            </select>
          </div>

          <div className="coffee-demo__field">
            <label className="coffee-demo__field-label" htmlFor="coffee-creamer">
              Creamer
            </label>
            <select
              id="coffee-creamer"
              className="coffee-demo__select"
              value={creamer}
              onChange={(e) => setCreamer(e.target.value as (typeof CREAMERS)[number])}
            >
              {CREAMERS.map((c) => (
                <option key={c} value={c}>
                  {CREAMER_LABELS[c]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="coffee-demo__footnote">
          Pricing from <code>src/domain/coffee/pricer.ts</code>
        </p>
      </section>
    </div>
  );
}