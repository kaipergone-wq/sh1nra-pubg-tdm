
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

type Entry = { id: string; nickname: string; team: string | null; status: string };

export default function Home() {
  const [nickname, setNickname] = useState('');
  const [team, setTeam] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [message, setMessage] = useState('');

  async function loadEntries() {
    const { data, error } = await supabase.from('registrations')
      .select('id,nickname,team,status').eq('status', 'approved').order('created_at');
    if (!error && data) setEntries(data as Entry[]);
  }

  useEffect(() => { loadEntries(); }, []);

  async function register(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    const { error } = await supabase.from('registrations').insert({
      nickname: nickname.trim(), team: team.trim() || null
    });
    if (error) setMessage('Бүртгэл амжилтгүй.');
    else {
      setMessage('Бүртгэлийн хүсэлт амжилттай илгээгдлээ.');
      setNickname('');
      setTeam('');
    }
  }

  return (
    <main className="wrap">
      <header>
        <div className="mark">S</div>
        <div>
          <p className="eyebrow">MONGOLIA • PUBG MOBILE</p>
          <h1>SH1NRA <span>PUBG TDM</span></h1>
        </div>
      </header>
      <section className="hero">
        <p className="eyebrow">32 PLAYER TOURNAMENT</p>
        <h2>Өөрийгөө сорь.<br/><span>Аваргаа тодруул.</span></h2>
        <p className="muted">SH1NRA PUBG TDM тэмцээний албан ёсны бүртгэлийн хуудас.</p>
        <div className="stats">
          <div><b>32</b><small>ОРОЛЦОГЧ</small></div>
          <div><b>10,000₮</b><small>БҮРТГЭЛ</small></div>
          <div><b>150,000₮</b><small>ШАГНАЛЫН САН</small></div>
        </div>
      </section>
      <section className="prizes">
        <h3>Шагналын сан</h3>
        <div className="prizegrid">
          {['1-р байр|60,000₮','2-р байр|40,000₮','3-р байр|30,000₮','4-р байр|20,000₮'].map(x => {
            const [a,b] = x.split('|');
            return <div className="prize" key={a}><small>{a}</small><b>{b}</b></div>;
          })}
        </div>
      </section>
      <section className="panel">
        <h3>Тэмцээнд бүртгүүлэх</h3>
        <form onSubmit={register}>
          <label>Тоглогчийн нэр
            <input value={nickname} onChange={e=>setNickname(e.target.value)} required maxLength={30} placeholder="PUBG nickname"/>
          </label>
          <label>Багийн нэр (заавал биш)
            <input value={team} onChange={e=>setTeam(e.target.value)} maxLength={40} placeholder="Team name"/>
          </label>
          <button type="submit">Бүртгүүлэх</button>
        </form>
        {message && <p className="message">{message}</p>}
      </section>
      <section className="panel">
        <h3>Баталгаажсан оролцогчид <span className="count">{entries.length}/32</span></h3>
        {entries.length ? <ol>{entries.map(p=><li key={p.id}>{p.nickname}{p.team ? <small> — {p.team}</small> : null}</li>)}</ol> : <p className="muted">Одоогоор баталгаажсан оролцогч алга.</p>}
      </section>
      <footer>© 2026 SH1NRA PUBG TDM • Mongolia</footer>
    </main>
  );
}
