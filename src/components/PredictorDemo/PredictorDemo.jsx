import { useState } from 'react';
import './PredictorDemo.css';

// The same 2-bit saturating counter as rtl/two_bit_predictor.v, including its
// reset state (weakly not taken).
const STATES = ['Strongly not taken', 'Weakly not taken', 'Weakly taken', 'Strongly taken'];
const RESET_STATE = 1;
const LOOP = [true, true, true, true, true, false];

const predicts = (state) => state >= 2;
const update = (state, taken) => (taken ? Math.min(state + 1, 3) : Math.max(state - 1, 0));
const run = (history) =>
  history.reduce(
    ({ state, results }, taken) => ({
      state: update(state, taken),
      results: [...results, { taken, correct: predicts(state) === taken }],
    }),
    { state: RESET_STATE, results: [] },
  );

export default function PredictorDemo() {
  const [history, setHistory] = useState([]);
  const { state, results } = run(history);
  const correct = results.filter((result) => result.correct).length;
  const latest = results.at(-1);

  return (
    <div className="predictor">
      <ol className="predictor__states" aria-label="Counter state">
        {STATES.map((label, index) => (
          <li key={label} className={index === state ? 'is-current' : ''} aria-current={index === state ? 'true' : undefined}>
            <code>{index.toString(2).padStart(2, '0')}</code>
            <span>{label}</span>
          </li>
        ))}
      </ol>

      <p className="predictor__guess" role="status">
        {latest && (latest.correct ? 'Correct guess. ' : 'Wrong guess, two cycles lost. ')}
        Next prediction: <strong>{predicts(state) ? 'taken' : 'not taken'}</strong>.
      </p>

      <div className="predictor__actions">
        <button type="button" className="button button--primary" onClick={() => setHistory([...history, true])}>Branch taken</button>
        <button type="button" className="button button--secondary" onClick={() => setHistory([...history, false])}>Not taken</button>
        <button type="button" className="button button--secondary" onClick={() => setHistory([...history, ...LOOP])}>Run a loop of six</button>
        <button type="button" className="predictor__reset text-link" onClick={() => setHistory([])} disabled={!history.length}>Reset</button>
      </div>

      {results.length > 0 && (
        <>
          <ul className="predictor__history" aria-label="Branch history">
            {results.slice(-24).map((result, index, shown) => (
              <li key={results.length - shown.length + index} className={result.correct ? 'is-correct' : 'is-wrong'}>
                <span aria-hidden="true">{result.taken ? 'T' : 'N'}</span>
                <span className="visually-hidden">
                  {result.taken ? 'Taken' : 'Not taken'}, {result.correct ? 'predicted' : 'mispredicted'}
                </span>
              </li>
            ))}
          </ul>
          <p className="predictor__score">
            {correct} of {results.length} predicted, {Math.round((correct / results.length) * 100)} percent
          </p>
        </>
      )}
    </div>
  );
}
