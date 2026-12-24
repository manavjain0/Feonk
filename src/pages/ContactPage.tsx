import React, { useEffect, useRef, useState } from 'react';
import './ContactPage.css';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [concern, setConcern] = useState('');
  const [bad, setBad] = useState<{ n?: boolean; e?: boolean; m?: boolean }>({});
  const [statusMsg, setStatusMsg] = useState('');
  const [showThanks, setShowThanks] = useState(false);

  const okBtnRef = useRef<HTMLButtonElement | null>(null);

  const closeThanks = () => {
    setShowThanks(false);
    setName('');
    setEmail('');
    setPhone('');
    setConcern('');
    setBad({});
    setStatusMsg('');
  };

  useEffect(() => {
    if (!showThanks) return;
    okBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeThanks();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showThanks]);

  const handleSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const n = name.trim();
    const e = email.trim();
    const p = phone.trim();
    const m = concern.trim();

    const nextBad = {
      n: !n,
      e: !/^\S+@\S+\.\S+$/.test(e),
      m: !m,
    };

    setBad(nextBad);

    if (nextBad.n || nextBad.e || nextBad.m) {
      setStatusMsg('Please check the highlighted fields.');
      return;
    }

    setStatusMsg('Your email app should open now. Press send there.');
    setShowThanks(true);

    const subject = encodeURIComponent(`Concern from ${n}`);
    const body = encodeURIComponent(
      `${m}\n\nName: ${n}\nEmail: ${e}${p ? `\nPhone: ${p}` : ''}`,
    );
    window.location.href = `mailto:info@feonkpay.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fp-contact-root" id="top">
      <div className="bgfx" aria-hidden="true">
        <svg viewBox="0 0 24 24" style={{ '--x': '5%', '--y': '12%', '--s': '96px', '--r': '-14deg', '--d': '10s', '--l': '-3s' } as React.CSSProperties}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '44%', '--y': '6%', '--s': '34px', '--r': '8deg', '--d': '12s', '--l': '-6s' } as React.CSSProperties}><path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.3A8 8 0 1 1 21 12z" /></svg>
        <svg className="g" viewBox="0 0 24 24" style={{ '--x': '86%', '--y': '10%', '--s': '44px', '--r': '12deg', '--d': '9s', '--l': '-2s' } as React.CSSProperties}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '92%', '--y': '48%', '--s': '84px', '--r': '-6deg', '--d': '13s', '--l': '-8s' } as React.CSSProperties}><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '3%', '--y': '52%', '--s': '52px', '--r': '10deg', '--d': '11s', '--l': '-5s' } as React.CSSProperties}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '40%', '--y': '84%', '--s': '70px', '--r': '-10deg', '--d': '14s', '--l': '-9s' } as React.CSSProperties}><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
        <svg className="g" viewBox="0 0 24 24" style={{ '--x': '80%', '--y': '80%', '--s': '108px', '--r': '6deg', '--d': '10s', '--l': '-4s' } as React.CSSProperties}><circle cx="12" cy="12" r="9" /><path d="M8 8h8M8 12h8M8 8c4.5 0 4.5 4 0 4l5 5" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '20%', '--y': '86%', '--s': '30px', '--r': '0deg', '--d': '12s', '--l': '-7s' } as React.CSSProperties}><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '24%', '--y': '24%', '--s': '44px', '--r': '-8deg', '--l': '-4s' } as React.CSSProperties}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
        <svg className="g" viewBox="0 0 24 24" style={{ '--x': '66%', '--y': '16%', '--s': '40px', '--r': '14deg', '--l': '-2s' } as React.CSSProperties}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '30%', '--y': '46%', '--s': '60px', '--r': '10deg', '--l': '-9s' } as React.CSSProperties}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '12%', '--y': '70%', '--s': '72px', '--r': '-6deg', '--l': '-6s' } as React.CSSProperties}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></svg>
        <svg className="g" viewBox="0 0 24 24" style={{ '--x': '52%', '--y': '92%', '--s': '58px', '--r': '6deg', '--l': '-11s' } as React.CSSProperties}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '66%', '--y': '3%', '--s': '66px', '--r': '-10deg', '--l': '-5s' } as React.CSSProperties}><path d="M3 8V6a2 2 0 0 1 2-2h12v4" /><path d="M3 8h18v12H5a2 2 0 0 1-2-2z" /><path d="M16 14h2" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '14%', '--y': '36%', '--s': '36px', '--r': '0deg', '--l': '-1s' } as React.CSSProperties}><path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '90%', '--y': '66%', '--s': '46px', '--r': '8deg', '--l': '-7s' } as React.CSSProperties}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        <svg viewBox="0 0 24 24" style={{ '--x': '34%', '--y': '70%', '--s': '26px', '--r': '0deg', '--l': '-3s' } as React.CSSProperties}><path d="M12 5v14M5 12h14" /></svg>
        <svg className="g" viewBox="0 0 24 24" style={{ '--x': '74%', '--y': '92%', '--s': '40px', '--r': '0deg', '--l': '-8s' } as React.CSSProperties}><circle cx="12" cy="12" r="8" /></svg>
      </div>

      <main className="hero">
        <div className="w">
          <section>
            <p className="tag">General</p>
            <h1 className="shiny">
              Let’s talk<span>.</span>
            </h1>
            <p className="sub">
              Tell us what you need help with. Your email app will open with your query addressed
              to the FeonkPay team.
            </p>
            <a className="c" href="mailto:info@feonkpay.com">
              <i>
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </i>
              <span>
                <small>Email</small>info@feonkpay.com
              </span>
              <em>→</em>
            </a>
            <a className="c" href="tel:+919329031331">
              <i>
                <svg viewBox="0 0 24 24">
                  <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
                </svg>
              </i>
              <span>
                <small>Call us</small>+91 93290 31331
              </span>
              <em>→</em>
            </a>
          </section>

          <form id="f" noValidate onSubmit={handleSubmit}>
            <div className="BG" aria-hidden="true">
              <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                <path d="M256 176a80 80 0 1080 80 80.24 80.24 0 00-80-80zm172.72 80a165.53 165.53 0 01-1.64 22.34l48.69 38.12a11.59 11.59 0 012.63 14.78l-46.06 79.52a11.64 11.64 0 01-14.14 4.93l-57.25-23a176.56 176.56 0 01-38.82 22.67l-8.56 60.78a11.93 11.93 0 01-11.51 9.86h-92.12a12 12 0 01-11.51-9.53l-8.56-60.78A169.3 169.3 0 01151.05 393L93.8 416a11.64 11.64 0 01-14.14-4.92L33.6 331.57a11.59 11.59 0 012.63-14.78l48.69-38.12A174.58 174.58 0 0183.28 256a165.53 165.53 0 011.64-22.34l-48.69-38.12a11.59 11.59 0 01-2.63-14.78l46.06-79.52a11.64 11.64 0 0114.14-4.93l57.25 23a176.56 176.56 0 0138.82-22.67l8.56-60.78A11.93 11.93 0 01209.94 26h92.12a12 12 0 0111.51 9.53l8.56 60.78A169.3 169.3 0 01361 119l57.2-23a11.64 11.64 0 0114.14 4.92l46.06 79.52a11.59 11.59 0 01-2.63 14.78l-48.69 38.12a174.58 174.58 0 011.64 22.66z" />
              </svg>
            </div>
            <p className="tag">Send a concern</p>
            <h2>How can we help?</h2>

            <div className={`f${bad.n ? ' bad' : ''}`}>
              <input
                id="n"
                placeholder=" "
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setBad((b) => ({ ...b, n: false }));
                  setStatusMsg('');
                }}
              />
              <label htmlFor="n">Your name</label>
            </div>

            <div className={`f half${bad.e ? ' bad' : ''}`}>
              <input
                id="e"
                placeholder=" "
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setBad((b) => ({ ...b, e: false }));
                  setStatusMsg('');
                }}
              />
              <label htmlFor="e">Email address</label>
            </div>

            <div className="f half">
              <input
                id="p"
                placeholder=" "
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setStatusMsg('');
                }}
              />
              <label htmlFor="p">Phone (optional)</label>
            </div>

            <div className={`f${bad.m ? ' bad' : ''}`}>
              <textarea
                id="m"
                placeholder=" "
                value={concern}
                onChange={(e) => {
                  setConcern(e.target.value);
                  setBad((b) => ({ ...b, m: false }));
                  setStatusMsg('');
                }}
              />
              <label htmlFor="m">Your concern</label>
            </div>

            <button className="send" type="submit" aria-label="Prepare email" />
            <p id="msg" role="status">
              {statusMsg}
            </p>
          </form>
        </div>
      </main>

      <div
        id="thx"
        className={`ok${showThanks ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="okt"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeThanks();
        }}
      >
        <div className="okc">
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24" />
            <path d="M14 27l8 8 16-17" />
          </svg>
          <h3 id="okt">Thank you!</h3>
          <p>
            Your email app is opening. Press send there and we’ll get back to you soon.
          </p>
          <button ref={okBtnRef} type="button" id="okb" onClick={closeThanks}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
