'use client';

import { useEffect, useMemo, useState } from 'react';

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const slots = ['8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM'];

type Availability = Record<string, string[]>;

export default function Home() {
  const [weekStart, setWeekStart] = useState('2026-08-24');
  const [availability, setAvailability] = useState<Availability>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('tutor-slot-availability');
    if (stored) setAvailability(JSON.parse(stored));
  }, []);

  const weekLabel = useMemo(() => {
    const start = new Date(`${weekStart}T00:00:00`);
    const end = new Date(start); end.setDate(start.getDate() + 6);
    return `${start.toLocaleDateString('en-IN',{day:'numeric',month:'short'})} – ${end.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}`;
  }, [weekStart]);

  function toggle(day: string, slot: string) {
    setSaved(false);
    setAvailability(prev => ({ ...prev, [day]: prev[day]?.includes(slot) ? prev[day].filter(x => x !== slot) : [...(prev[day] || []), slot] }));
  }

  function save() {
    localStorage.setItem('tutor-slot-availability', JSON.stringify(availability));
    setSaved(true);
  }

  function clearAll() { setAvailability({}); setSaved(false); localStorage.removeItem('tutor-slot-availability'); }

  return <main>
    <div className="shell">
      <header>
        <div><div className="eyebrow">TUTOR SLOT FINDER</div><h1>Weekly availability</h1><p>Set the times your son is available for his online classes.</p></div>
        <div className="badge">Requirement 1</div>
      </header>

      <section className="controls">
        <div><label htmlFor="week">Week starting</label><input id="week" type="date" value={weekStart} onChange={e => {setWeekStart(e.target.value);setSaved(false)}} /></div>
        <div className="week-label">{weekLabel}</div>
        <button className="secondary" onClick={clearAll}>Clear</button>
      </section>

      <section className="card">
        <div className="card-head"><div><h2>Choose available times</h2><p>Tap a time to mark it available. You can select multiple times.</p></div><span>{Object.values(availability).reduce((n, x) => n + x.length, 0)} selected</span></div>
        <div className="calendar-wrap">
          <div className="calendar">
            <div className="time-head">TIME</div>
            {days.map(day => <div className="day-head" key={day}>{day}</div>)}
            {slots.map(slot => <><div className="time" key={`t-${slot}`}>{slot}</div>{days.map(day => <button aria-label={`${day} ${slot}`} className={`cell ${availability[day]?.includes(slot) ? 'selected' : ''}`} key={`${day}-${slot}`} onClick={() => toggle(day, slot)}>{availability[day]?.includes(slot) ? '✓' : ''}</button>)}</>)}
          </div>
        </div>
      </section>

      <div className="actions"><div>{saved ? <strong className="success">✓ Availability saved on this device</strong> : <span>Select the times, then save.</span>}</div><button className="primary" onClick={save}>Save availability</button></div>
      <p className="note">For this first milestone, availability is saved locally on this device. We will add the shared database and tutor booking in later requirements.</p>
    </div>
  </main>;
}
