import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { readChoice, saveChoice, startPixel, type Choice } from './metaPixel';

const btn = 'rounded-xl border-2 border-slate-950 bg-white px-5 py-2 font-mono text-sm font-bold text-slate-950';

/** Asks before any Meta measurement loads. Rendered after mount, so the prerendered page is unchanged. */
export default function AdMeasurementChoice() {
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'yes') startPixel();
    setAsk(choice === null);
  }, []);

  if (!ask) return null;

  const choose = (choice: Choice) => () => {
    saveChoice(choice);
    if (choice === 'yes') startPixel();
    setAsk(false);
  };

  return (
    <div role="region" aria-label="Ad measurement choice" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border-2 border-slate-950 bg-white p-4 text-sm text-slate-700 shadow-[6px_6px_0_#14b8a6]">
      <p>
        May we use Meta cookies to see if our Facebook and Instagram ads lead to registrations? We don&rsquo;t send Meta your name, email or answers.{' '}
        <Link to="/hackathon/privacy#services" className="font-semibold text-teal-800 underline">Details</Link>
      </p>
      <div className="mt-3 flex gap-3">
        <button type="button" onClick={choose('yes')} className={btn}>Allow</button>
        <button type="button" onClick={choose('no')} className={btn}>No thanks</button>
      </div>
    </div>
  );
}
