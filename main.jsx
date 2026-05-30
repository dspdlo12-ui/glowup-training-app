import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircle2, Dumbbell, Droplets, Salad, Sparkles, Users, Copy, CalendarDays } from 'lucide-react';
import './styles.css';

const weekPlan = [
  {
    day: 'Montag',
    focus: 'Push + Glow Start',
    workout: ['Aufwärmen: 8 Min. Mobility + lockeres Seilspringen', 'Liegestütze oder Bankdrücken: 4 × 8–12', 'Schulterdrücken: 3 × 8–10', 'Dips oder Trizepsdrücken: 3 × 10–12', 'Plank: 3 × 45–60 Sek.'],
    food: ['Haferflocken mit Beeren, Joghurt/Skyr und Nüssen', 'Hähnchen/Tofu Bowl mit Reis, Avocado und Gemüse', 'Lachs/Eier/Linsen + Süßkartoffel + Salat'],
    drinks: ['2,5–3 L Wasser', 'Grüner Tee oder Minztee', 'Keine Softdrinks'],
    glow: ['Gesicht reinigen', 'Feuchtigkeitspflege', 'Sonnenschutz am Morgen']
  },
  {
    day: 'Dienstag',
    focus: 'Beine + Haltung',
    workout: ['Kniebeugen: 4 × 8–12', 'Rumänisches Kreuzheben: 3 × 8–10', 'Ausfallschritte: 3 × 10 pro Seite', 'Wadenheben: 4 × 12–15', '10 Min. Stretching Hüfte/Beine'],
    food: ['Omelett/Tofu Scramble mit Gemüse', 'Vollkorn-Wrap mit Protein + Salat', 'Rind mager/Bohnen/Tempeh + Kartoffeln + Brokkoli'],
    drinks: ['Wasser direkt nach dem Aufstehen', 'Elektrolyte bei starkem Schwitzen', 'Kamillentee abends'],
    glow: ['10 Min. Spaziergang in Tageslicht', 'Aufrechte Haltung üben', '7–9 Stunden Schlaf planen']
  },
  {
    day: 'Mittwoch',
    focus: 'Pull + Rückenbreite',
    workout: ['Klimmzüge/Latzug: 4 × 6–12', 'Rudern: 4 × 8–12', 'Face Pulls: 3 × 12–15', 'Bizepscurls: 3 × 10–12', 'Dead Bug: 3 × 10 pro Seite'],
    food: ['Protein-Smoothie mit Banane, Beeren und Hafer', 'Thunfisch/Kichererbsen-Salat mit Olivenöl', 'Putenbrust/Tofu + Quinoa + Gemüse'],
    drinks: ['2,5–3 L Wasser', 'Ungesüßter Tee', 'Koffein nach 15 Uhr reduzieren'],
    glow: ['Kissenbezug wechseln', 'Nicht ins Gesicht fassen', 'Abends Gesicht reinigen']
  },
  {
    day: 'Donnerstag',
    focus: 'Active Recovery + Skin Day',
    workout: ['30–45 Min. lockeres Gehen oder Radfahren', '20 Min. Mobility', 'Nacken-/Schulter-Dehnung', 'Atemübung: 5 Min.', 'Optional: leichtes Bauchtraining'],
    food: ['Joghurt/Skyr oder Soja-Joghurt mit Kiwi', 'Gemüsesuppe + Vollkornbrot + Proteinquelle', 'Omega-3 Quelle: Lachs, Sardinen, Walnüsse oder Leinsamen'],
    drinks: ['Wasser mit Zitrone optional', 'Grüner Tee', 'Kein Alkohol'],
    glow: ['Sanfte Hautpflege, nicht übertreiben', 'Sonnenschutz', 'Früh schlafen']
  },
  {
    day: 'Freitag',
    focus: 'Full Body + Power',
    workout: ['Kreuzheben oder Hip Thrust: 4 × 5–8', 'Bankdrücken/Liegestütze: 3 × 8–12', 'Rudern: 3 × 8–12', 'Kniebeugen leicht: 3 × 10', 'Finisher: 6 × 30 Sek. schnell / 60 Sek. locker'],
    food: ['Eier/Tofu + Vollkorntoast + Tomaten', 'Reis-Bowl mit Protein und viel Gemüse', 'Pasta Vollkorn + Tomatensauce + Protein'],
    drinks: ['Wasser vor, während und nach Training', 'Kaffee nur früh', 'Tee statt Süßgetränk'],
    glow: ['Bart/Haar sauber pflegen', 'Nägel schneiden', 'Outfit für Samstag vorbereiten']
  },
  {
    day: 'Samstag',
    focus: 'Athletic + Freunde',
    workout: ['Sport mit Freunden: Fußball, Basketball, Boxen oder Calisthenics', 'Sprints: 8 × 10–20 Sek.', 'Core Circuit: 3 Runden', 'Dehnen: 10 Min.', 'Optional: Schritte-Ziel 10.000'],
    food: ['Proteinreiches Frühstück', 'Bunte Bowl: Gemüse, Protein, Kohlenhydrate, gesunde Fette', 'Leichtes Abendessen, nicht extrem fettig'],
    drinks: ['3 L Wasser bei viel Bewegung', 'Kokoswasser oder Elektrolyte optional', 'Alkohol möglichst vermeiden'],
    glow: ['Sozial aktiv sein', 'Saubere Kleidung', 'Duschen nach Sport']
  },
  {
    day: 'Sonntag',
    focus: 'Reset + Vorbereitung',
    workout: ['Spaziergang: 45–60 Min.', 'Ganzkörper-Stretching: 20 Min.', 'Foam Rolling optional', 'Leichte Core-Übungen', 'Trainingswoche reflektieren'],
    food: ['Meal Prep: Reis/Kartoffeln, Protein, Gemüse vorbereiten', 'Beeren, Kiwi, Paprika oder Zitrusfrüchte für Vitamin C', 'Zinkquellen: Eier, Fleisch, Kürbiskerne oder Hülsenfrüchte'],
    drinks: ['2,5 L Wasser', 'Kräutertee', 'Früh genug trinken, damit Schlaf nicht gestört wird'],
    glow: ['Wochenziele setzen', 'Hautpflege-Routine', 'Schlafenszeit festlegen']
  }
];

const modules = [
  { title: 'Kraft', text: 'Muskelaufbau, Grundübungen, progressive Steigerung.', icon: Dumbbell },
  { title: 'Glow Up', text: 'Haut, Schlaf, Pflege, Haltung, Ausstrahlung.', icon: Sparkles },
  { title: 'Ernährung', text: 'Protein, Gemüse, gesunde Fette, hautfreundliche Lebensmittel.', icon: Salad },
  { title: 'Hydration', text: 'Wasserziele, Tee, weniger Zuckergetränke.', icon: Droplets }
];

function getInitialState() {
  try {
    return JSON.parse(localStorage.getItem('glowup-progress')) || {};
  } catch {
    return {};
  }
}

function App() {
  const [selectedDay, setSelectedDay] = useState(weekPlan[0].day);
  const [progress, setProgress] = useState(getInitialState);
  const [friendName, setFriendName] = useState('');
  const [friends, setFriends] = useState(['Ali', 'Emir']);

  const today = weekPlan.find((item) => item.day === selectedDay);
  const completedDays = useMemo(() => Object.values(progress).filter(Boolean).length, [progress]);
  const inviteText = `Yo, willst du am ${selectedDay} mit mir trainieren? Fokus: ${today.focus}. Lass GlowUp durchziehen.`;

  function toggleComplete(day) {
    const next = { ...progress, [day]: !progress[day] };
    setProgress(next);
    localStorage.setItem('glowup-progress', JSON.stringify(next));
  }

  function addFriend(e) {
    e.preventDefault();
    const clean = friendName.trim();
    if (!clean) return;
    setFriends((prev) => [...prev, clean]);
    setFriendName('');
  }

  async function copyInvite() {
    await navigator.clipboard.writeText(inviteText);
    alert('Einladung kopiert!');
  }

  return (
    <main className="app">
      <section className="hero card">
        <div>
          <p className="eyebrow">Trainingsmodule · Ernährung · Haut · Freunde</p>
          <h1>GlowUp Training</h1>
          <p className="heroText">Dein Wochenplan von Montag bis Sonntag mit Training, Essen, Trinken, Hautpflege und Social-Training.</p>
          <div className="heroActions">
            <button onClick={() => toggleComplete(selectedDay)} className={progress[selectedDay] ? 'done' : ''}>
              <CheckCircle2 size={18} /> {progress[selectedDay] ? 'Heute erledigt' : 'Training bestätigen'}
            </button>
            <button className="secondary" onClick={copyInvite}><Copy size={18} /> Einladung kopieren</button>
          </div>
        </div>
        <div className="scoreBox">
          <span>{completedDays}/7</span>
          <p>Tage abgeschlossen</p>
        </div>
      </section>

      <section className="moduleGrid">
        {modules.map(({ title, text, icon: Icon }) => (
          <article className="card module" key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="layout">
        <aside className="card days">
          <h2><CalendarDays size={20} /> Wochenplan</h2>
          {weekPlan.map((item) => (
            <button key={item.day} onClick={() => setSelectedDay(item.day)} className={item.day === selectedDay ? 'active' : ''}>
              <span>{item.day}</span>
              {progress[item.day] && <CheckCircle2 size={18} />}
            </button>
          ))}
        </aside>

        <section className="card plan">
          <p className="eyebrow">{today.day}</p>
          <h2>{today.focus}</h2>
          <div className="columns">
            <Checklist title="Training" items={today.workout} />
            <Checklist title="Essen" items={today.food} />
            <Checklist title="Trinken" items={today.drinks} />
            <Checklist title="Glow Up" items={today.glow} />
          </div>
        </section>
      </section>

      <section className="card friends">
        <div>
          <h2><Users size={20} /> Freunde einladen</h2>
          <p>{inviteText}</p>
        </div>
        <form onSubmit={addFriend}>
          <input value={friendName} onChange={(e) => setFriendName(e.target.value)} placeholder="Name vom Freund" />
          <button>Hinzufügen</button>
        </form>
        <div className="friendList">
          {friends.map((name) => <span key={name}>{name}</span>)}
        </div>
      </section>
    </main>
  );
}

function Checklist({ title, items }) {
  return (
    <div className="checklist">
      <h3>{title}</h3>
      {items.map((item) => (
        <label key={item}>
          <input type="checkbox" />
          <span>{item}</span>
        </label>
      ))}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
