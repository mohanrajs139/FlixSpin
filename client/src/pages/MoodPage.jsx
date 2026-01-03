import { Link } from 'react-router-dom';

const MOODS = [
  {
    key: 'happy',
    title: 'Happy',
    description: 'Light, funny, and feel-good picks.'
  },
  {
    key: 'romantic',
    title: 'Romantic',
    description: 'Love stories and warm vibes.'
  },
  {
    key: 'action',
    title: 'Action',
    description: 'Fast, loud, and adrenaline.'
  },
  {
    key: 'chill',
    title: 'Chill',
    description: 'Easy watching and cozy movies.'
  },
  {
    key: 'spooky',
    title: 'Spooky',
    description: 'Dark, scary, and thrilling.'
  },
  {
    key: 'mindbending',
    title: 'Mind-bending',
    description: 'Mystery, sci-fi, and twists.'
  }
];

export default function MoodPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-50">Pick a mood</h2>
        <p className="mt-1 text-sm text-slate-300">We’ll translate it into genres and fetch a list of movies.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MOODS.map((m) => (
          <Link
            key={m.key}
            to={`/mood/${m.key}`}
            className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 shadow-xl backdrop-blur transition hover:border-slate-700"
          >
            <div className="text-base font-semibold text-slate-50">{m.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
