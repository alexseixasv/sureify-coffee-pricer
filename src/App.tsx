import { CoffeePricerDemo } from './demo/CoffeePricerDemo';

export function App() {
  return (
    <main className="coffee-demo-page">
      <h1 className="coffee-demo-page__title">Coffee pricer</h1>
      <p className="coffee-demo-page__intro">
        Domain logic:{' '}
        <code className="coffee-demo-page__code">src/domain/coffee/pricer.ts</code>
      </p>
      <CoffeePricerDemo />
    </main>
  );
}
