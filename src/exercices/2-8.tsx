import { useState } from "react";

function Counter({ value, onIncrement }: { value: number; onIncrement: () => void }) {
  return <button type="button" onClick={onIncrement}>{value}</button>;
}

export function Sum() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <>
      <Counter value={a} onIncrement={() => setA((previous) => previous + 1)} />
      <Counter value={b} onIncrement={() => setB((previous) => previous + 1)} />
      <p>Somme : {a + b}</p>
    </>
  );
}
