import { ArrowRight, ChevronDown } from 'lucide-react';
import { bases, budgets, interests, lengths, type Preferences } from '@/lib/planner';

const initial: Preferences = { base: 'any', time: 'any', interest: 'wildlife', budget: 'any' };

export function PlannerForm({ value = initial, home = false }: { value?: Preferences; home?: boolean }) {
  const fields = [
    { name: 'base', label: 'Departure town', options: [
      ['any', 'Not decided yet'], ['drake-bay', bases['drake-bay']], ['puerto-jimenez', bases['puerto-jimenez']],
      ['sierpe', bases.sierpe], ['uvita', bases.uvita], ['uvita-or-sierpe', 'Uvita or Sierpe'],
    ] },
    { name: 'time', label: 'Trip length', options: [['any', 'Flexible'], ...Object.entries(lengths)] },
    { name: 'interest', label: 'Main interest', options: Object.entries(interests) },
    { name: 'budget', label: 'Budget per person', options: [['any', 'Flexible'], ...Object.entries(budgets)] },
  ] as const;

  return (
    <section className={`planner-panel${home ? ' planner-panel-home' : ''}`} id="planner" aria-labelledby="planner-title">
      <div className="planner-heading">
        {home && <p className="eyebrow">Your adventure starts here</p>}
        <h2 id="planner-title">{home ? 'Find your perfect Corcovado National Park tour' : 'Set your trip preferences'}</h2>
        {home && <p>Find a wildlife walk, a challenging rainforest hike or an overnight trip that fits your time, interests and budget.</p>}
      </div>
      <form method="get" action="/plan#results" className="planner-form">
        <div className="planner-fields">
          {fields.map(({ name, label, options }) => (
            <label key={name}>
              <span id={`planner-label-${name}`}>{label}</span>
              <span className="select-shell">
                <select name={name} aria-labelledby={`planner-label-${name}`} defaultValue={value[name]}>
                  {options.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
                </select>
                <ChevronDown size={16} className="select-chevron" aria-hidden="true" />
              </span>
            </label>
          ))}
        </div>
        <div className="planner-actions">
          <button type="submit" className="button planner-submit">{home ? 'Show matching tours' : 'Show matching trips'} <ArrowRight size={17} aria-hidden="true" /></button>
          <p>{home ? 'Compare independent operators and check availability for your dates.' : 'Check dates and availability with the operator.'}</p>
        </div>
      </form>
    </section>
  );
}
