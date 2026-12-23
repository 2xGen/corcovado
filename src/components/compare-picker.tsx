'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

type Choice = { id: string; title: string; origin: string };

export function ComparePicker({ options, initial }: { options: Choice[]; initial: string[] }) {
  const [picked, setPicked] = useState(initial);
  return (
    <form className="comparison-picker" method="get" action="/compare#comparison">
      <fieldset>
        <legend>Choose up to three routes</legend>
        <input type="hidden" name="tour" value="" />
        <div className="comparison-choices">
          {options.map(({ id, title, origin }) => (
            <label key={id}>
              <input type="checkbox" name="tour" value={id} checked={picked.includes(id)} disabled={!picked.includes(id) && picked.length >= 3}
                onChange={(event) => {
                  const checked = event.currentTarget.checked;
                  setPicked((current) => checked ? (current.length < 3 ? [...current, id] : current) : current.filter((value) => value !== id));
                }} />
              <span><strong>{title}</strong><small>{origin}</small></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="planner-actions"><p aria-live="polite">{picked.length} of 3 selected</p><button className="button button-green" type="submit">Update comparison <ArrowRight size={17} /></button></div>
    </form>
  );
}
