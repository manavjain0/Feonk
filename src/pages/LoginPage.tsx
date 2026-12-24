import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

interface LoginPageProps {
  initialMode?: 'in' | 'up';
}

const SOCIAL_PROVIDERS: Array<[string, string]> = [
  [
    'Google',
    'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z',
  ],
  [
    'Apple',
    'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',
  ],
  [
    'Microsoft',
    'M0 0h11.377v11.372H0zm12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zm12.623 0H24V24H12.623',
  ],
];

const SOCIAL_LABELS: Record<string, [string, string]> = {
  Google: ['Sign in with Google', 'Email or phone'],
  Apple: ['Sign in with Apple', 'Apple ID'],
  Microsoft: ['Sign in with Microsoft', 'Email, phone, or Skype'],
};

const COINS: Array<{ left: string; s: string; t: string; d: string; w2?: boolean }> = [
  { left: '6%', s: '40px', t: '13s', d: '-2s' },
  { left: '19%', s: '56px', t: '17s', d: '-9s', w2: true },
  { left: '33%', s: '34px', t: '11s', d: '-5s' },
  { left: '48%', s: '46px', t: '15s', d: '-12s', w2: true },
  { left: '63%', s: '60px', t: '18s', d: '-7s' },
  { left: '78%', s: '38px', t: '12s', d: '-3s', w2: true },
  { left: '90%', s: '48px', t: '16s', d: '-14s' },
];

export const LoginPage: React.FC<LoginPageProps> = ({ initialMode = 'in' }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const $ = <T extends HTMLElement = HTMLElement>(sel: string) =>
      root.querySelector<T>(sel);
    const $$ = <T extends HTMLElement = HTMLElement>(sel: string) =>
      Array.from(root.querySelectorAll<T>(sel));

    const cleanups: Array<() => void> = [];
    const timeouts: number[] = [];
    const intervals: number[] = [];
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timeouts.push(id);
      return id;
    };

    const on = <K extends keyof HTMLElementEventMap>(
      el: EventTarget | null,
      type: K | string,
      handler: (e: Event) => void,
    ) => {
      if (!el) return;
      el.addEventListener(type, handler);
      cleanups.push(() => el.removeEventListener(type, handler));
    };

    // Place character --x offsets for the slanted scan shine across the headline
    const placeScan = () => {
      $$('.pb h2 .w > span').forEach((l) => {
        l.style.setProperty('--x', `${l.offsetLeft}px`);
      });
    };
    placeScan();
    on(window, 'resize', placeScan);
    let alive = true;
    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (alive) placeScan();
      });
    }

    // Left panel subtle pointer parallax
    const pn = $('#pn');
    on(pn, 'pointermove', (ev) => {
      const e = ev as PointerEvent;
      if (!pn) return;
      const r = pn.getBoundingClientRect();
      pn.style.setProperty('--px', String((e.clientX - r.left - r.width / 2) * -0.04));
      pn.style.setProperty('--py', String((e.clientY - r.top - r.height / 2) * -0.04));
    });

    const f = $<HTMLFormElement>('#f');
    const id = $<HTMLInputElement>('#id');
    const pw = $<HTMLInputElement>('#pw');
    const go = $<HTMLButtonElement>('#go');
    const sh = $<HTMLButtonElement>('#sh');
    const dh = $('#dh');
    const dp = $('#dp');
    const nt = $('#nt');

    const chk = (el: HTMLInputElement | null, ok: boolean, msg: string) => {
      if (!el || !el.parentElement) return false;
      const p = el.parentElement;
      p.classList.toggle('err', !ok);
      const m = p.querySelector('.msg');
      if (m) m.textContent = ok ? '' : msg;
      return ok;
    };

    const clr = (el: HTMLInputElement | null) => {
      if (!el || !el.parentElement) return;
      el.parentElement.classList.remove('err');
      const m = el.parentElement.querySelector('.msg');
      if (m) m.textContent = '';
    };

    const shake = (el: HTMLElement | null) => {
      if (!el) return;
      el.classList.remove('sk');
      void el.offsetWidth;
      el.classList.add('sk');
    };

    // Show/hide password on Sign in
    on(sh, 'click', () => {
      if (!pw || !sh) return;
      const s = pw.type === 'password';
      pw.type = s ? 'text' : 'password';
      sh.textContent = s ? 'Hide' : 'Show';
      sh.setAttribute('aria-label', s ? 'Hide password' : 'Show password');
    });

    [id, pw].forEach((el) => on(el, 'input', () => clr(el)));

    // Sign in submit
    on(f, 'submit', (ev) => {
      ev.preventDefault();
      if (!id || !pw || !go || !f) return;
      const a = chk(
        id,
        /^(\d{10}|[A-Za-z0-9._%+-]+@[Gg][Mm][Aa][Ii][Ll]\.[Cc][Oo][Mm])$/.test(id.value.trim()),
        'Enter your 10-digit mobile number or Gmail',
      );
      const b = chk(pw, pw.value.length >= 6, 'Password must be at least 6 characters');
      if (!(a && b)) {
        shake(f);
        return;
      }
      go.classList.add('ld');
      later(() => {
        go.classList.remove('ld');
        if (dh) dh.innerHTML = 'You’re <em>signed in</em>';
        if (dp) dp.textContent = 'Your retailer portal preview is ready.';
        root.classList.add('ok');
      }, 1500);
    });

    // Mode toggle (Sign in / Create account)
    const segButtons = $$<HTMLButtonElement>('#seg button');
    const verified = { e: false, p: false };

    const setView = (v: string) => {
      root.classList.remove('ok');
      root.classList.toggle('su', v === 'up');
      segButtons.forEach((b) => b.classList.toggle('on', b.dataset.go === v));
      nt?.classList.remove('on');
    };

    const queryMode =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('mode')
        : null;
    if (initialMode === 'up' || queryMode === 'signup' || queryMode === 'up') {
      setView('up');
    }

    on(root, 'click', (ev) => {
      const target = ev.target as HTMLElement | null;
      const t = target?.closest<HTMLElement>('[data-go]');
      if (t && t.dataset.go) {
        ev.preventDefault();
        setView(t.dataset.go);
      }
    });

    on($('#fg'), 'click', (ev) => {
      ev.preventDefault();
      nt?.classList.add('on');
    });

    // Show/hide password toggles across Create account & Social modal
    $$<HTMLButtonElement>('[data-sh]').forEach((b) => {
      on(b, 'click', () => {
        const targetId = b.dataset.sh;
        if (!targetId) return;
        const el = $<HTMLInputElement>(`#${targetId}`);
        if (!el) return;
        const s = el.type === 'password';
        el.type = s ? 'text' : 'password';
        b.textContent = s ? 'Hide' : 'Show';
      });
    });

    // 3-step Create Account flow
    const steps = $$('.stp');
    let cur = 0;
    const nm = $<HTMLInputElement>('#nm');
    const em = $<HTMLInputElement>('#em');
    const ph = $<HTMLInputElement>('#ph');
    const p1 = $<HTMLInputElement>('#p1');
    const p2 = $<HTMLInputElement>('#p2');
    const n1 = $<HTMLButtonElement>('#n1');
    const n2 = $<HTMLButtonElement>('#n2');
    const gu = $<HTMLButtonElement>('#gu');
    const sm = $('#sm');
    const bar = $('#bar');
    const sl = $('#sl');
    const ht = $('#ht');

    const goStep = (n: number) => {
      cur = n;
      steps.forEach((x, i) => x.classList.toggle('on', i === n));
      if (bar) bar.style.transform = `scaleX(${(n + 1) / 3})`;
      if (sl) sl.textContent = `Step ${n + 1} of 3`;
      const input = steps[n]?.querySelector<HTMLInputElement>('input');
      if (input && !input.readOnly && n !== 1) {
        later(() => input.focus(), 120);
      }
    };

    $$('[data-b]').forEach((b) => on(b, 'click', () => goStep(cur - 1)));

    on(nm, 'input', () => {
      clr(nm);
      if (n1 && nm) n1.disabled = nm.value.trim().length < 2;
    });
    on(nm, 'keydown', (ev) => {
      const e = ev as KeyboardEvent;
      if (e.key === 'Enter' && n1 && !n1.disabled) {
        e.preventDefault();
        goStep(1);
      }
    });
    on(n1, 'click', () => goStep(1));

    // Verify email + phone
    const okE = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    const okP = (v: string) => /^[6-9]\d{9}$/.test(v);

    const ready = () => {
      const d = verified.e && verified.p;
      if (n2) n2.disabled = !d;
      if (ht) ht.style.display = d ? 'none' : 'block';
    };

    on(ph, 'input', () => {
      if (ph) ph.value = ph.value.replace(/\D/g, '');
    });

    // OTP popup logic
    const ov = $('#ov');
    const oc = $('#oc');
    const ot = $('#ot');
    const od = $('#od');
    const oe = $('#oe');
    const rs = $<HTMLButtonElement>('#rs');
    const bx = $$<HTMLInputElement>('.ob');
    let act: { k: 'e' | 'p'; el: HTMLInputElement } | null = null;
    let tm = 0;
    let ss = 0;
    let ft = 0;

    const mask = (k: 'e' | 'p', v: string) =>
      k === 'p'
        ? `+91 ${v.slice(0, 2)}••••••${v.slice(-2)}`
        : v.replace(/^(.{2}).*(@.*)$/, '$1•••$2');

    const startResendTimer = () => {
      let s = 30;
      if (rs) {
        rs.disabled = true;
        rs.textContent = 'Resend in 30s';
      }
      window.clearInterval(tm);
      tm = window.setInterval(() => {
        s -= 1;
        if (s <= 0) {
          window.clearInterval(tm);
          if (rs) {
            rs.disabled = false;
            rs.textContent = 'Resend code';
          }
        } else if (rs) {
          rs.textContent = `Resend in ${s}s`;
        }
      }, 1000);
      intervals.push(tm);
    };

    const closeOtp = () => {
      window.clearTimeout(ft);
      ov?.classList.remove('on');
      window.clearInterval(tm);
      later(() => {
        if (ov && !ov.classList.contains('on')) {
          ov.hidden = true;
          ov.classList.remove('okk');
        }
      }, 320);
    };

    const chkOtp = () => {
      const c = bx.map((x) => x.value).join('');
      if (c.length < 6) {
        if (oe) oe.textContent = 'Enter all 6 digits';
        return;
      }
      if (c !== '123456') {
        if (oe) oe.textContent = 'That code is not correct. Please try again.';
        oc?.classList.add('er');
        bx.forEach((b) => b.classList.add('er'));
        shake(oc);
        later(() => {
          oc?.classList.remove('er');
          bx.forEach((b) => {
            b.classList.remove('er');
            b.value = '';
          });
          bx[0]?.focus();
        }, 650);
        return;
      }
      const a = act;
      oc?.classList.remove('sp');
      oc?.classList.add('ok');
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      later(() => {
        if (a) {
          verified[a.k] = true;
          a.el.parentElement?.classList.add('vd');
          a.el.readOnly = true;
          clr(a.el);
        }
        closeOtp();
        ready();
      }, 1400);
    };

    const fillOtp = () => {
      window.clearTimeout(ft);
      '123456'.split('').forEach((c, j) => {
        if (bx[j]) bx[j].value = c;
      });
      ft = later(() => {
        if (ov?.classList.contains('on')) chkOtp();
      }, 900);
    };

    const openOtp = (k: 'e' | 'p', el: HTMLInputElement) => {
      act = { k, el };
      if (ot) ot.textContent = k === 'p' ? 'Verify your mobile number' : 'Verify your email';
      if (od) od.textContent = `Enter the 6-digit code sent to ${mask(k, el.value.trim())}`;
      bx.forEach((b) => {
        b.value = '';
        b.classList.remove('er');
      });
      if (oe) oe.textContent = '';
      if (oc) oc.className = 'oc';
      window.clearTimeout(ss);
      if (ov) {
        ov.hidden = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            ov.classList.add('on');
          });
        });
      }
      ss = later(() => {
        oc?.classList.add('sp', 'sw');
        bx[0]?.focus({ preventScroll: true });
        later(() => {
          oc?.classList.remove('sw');
          fillOtp();
        }, 700);
      }, 550);
      startResendTimer();
    };

    const contactPairs: Array<['e' | 'p', HTMLInputElement | null, (v: string) => boolean, string]> = [
      ['e', em, okE, 'Enter a valid email address'],
      ['p', ph, okP, 'Enter a valid 10-digit mobile number'],
    ];

    contactPairs.forEach(([k, el, ok, errMsg]) => {
      if (!el) return;
      const btn = el.parentElement?.querySelector<HTMLButtonElement>('.vf') ?? null;
      on(el, 'input', () => {
        clr(el);
        if (btn) btn.disabled = !ok(el.value.trim());
      });
      on(el, 'blur', () => {
        if (el.value && !ok(el.value.trim()) && !el.readOnly) {
          chk(el, false, errMsg);
        }
      });
      on(btn, 'click', () => openOtp(k, el));
    });

    on(n2, 'click', () => goStep(2));

    on(rs, 'click', () => {
      if (oe) oe.textContent = '';
      startResendTimer();
      fillOtp();
    });

    bx.forEach((b, i) => {
      on(b, 'input', () => {
        b.value = b.value.replace(/\D/g, '').slice(-1);
        if (b.value && i < 5) bx[i + 1]?.focus();
        if (bx.every((x) => x.value)) chkOtp();
      });
      on(b, 'keydown', (ev) => {
        const e = ev as KeyboardEvent;
        if (e.key === 'Backspace' && !b.value && i > 0) {
          bx[i - 1]?.focus();
          if (bx[i - 1]) bx[i - 1].value = '';
        }
        if (e.key === 'Enter') chkOtp();
      });
      on(b, 'paste', (ev) => {
        const e = ev as ClipboardEvent;
        const t = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6);
        if (!t) return;
        e.preventDefault();
        t.split('').forEach((c, j) => {
          if (bx[j]) bx[j].value = c;
        });
        bx[Math.min(t.length, 5)]?.focus();
        if (t.length === 6) chkOtp();
      });
    });

    on($('#ox'), 'click', closeOtp);
    on(ov, 'click', (ev) => {
      if (ev.target === ov) closeOtp();
    });
    on(document, 'keydown', (ev) => {
      const e = ev as KeyboardEvent;
      if (e.key === 'Escape' && ov && !ov.hidden) closeOtp();
    });

    // Password step
    on(p1, 'input', () => {
      if (!p1 || !sm) return;
      const v = p1.value;
      let s = 0;
      if (v.length >= 6) s += 1;
      if (v.length >= 10) s += 1;
      if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s += 1;
      if (/\d/.test(v) && /[^A-Za-z0-9]/.test(v)) s += 1;
      sm.dataset.s = String(s);
      clr(p1);
    });
    on(p2, 'input', () => clr(p2));

    const createAccount = () => {
      if (!p1 || !p2 || !gu) return;
      const a = chk(p1, p1.value.length >= 6, 'Password must be at least 6 characters');
      const b = chk(p2, p2.value.length > 0 && p2.value === p1.value, 'Passwords do not match');
      if (!(a && b)) {
        shake($('#s3'));
        return;
      }
      gu.classList.add('ld');
      later(() => {
        gu.classList.remove('ld');
        if (dh) dh.innerHTML = 'Account <em>created</em>';
        const firstName = nm?.value.trim().split(/\s+/)[0] || 'Partner';
        if (dp) dp.textContent = `Welcome to FeonkPay, ${firstName}. Your account is ready.`;
        root.classList.add('ok');
      }, 1500);
    };

    on(gu, 'click', createAccount);
    on(p2, 'keydown', (ev) => {
      const e = ev as KeyboardEvent;
      if (e.key === 'Enter') {
        e.preventDefault();
        createAccount();
      }
    });

    const resetUp = () => {
      [nm, em, ph, p1, p2].forEach((el) => {
        if (!el) return;
        el.value = '';
        el.readOnly = false;
        if (el === p1 || el === p2) el.type = 'password';
        el.parentElement?.classList.remove('vd', 'err');
        const m = el.parentElement?.querySelector('.msg');
        if (m) m.textContent = '';
      });
      $$('[data-sh]').forEach((b) => {
        b.textContent = 'Show';
      });
      verified.e = false;
      verified.p = false;
      if (n1) n1.disabled = true;
      $$<HTMLButtonElement>('.vf').forEach((b) => {
        b.disabled = true;
      });
      if (sm) sm.dataset.s = '0';
      ready();
      goStep(0);
    };

    on($('#bk'), 'click', () => {
      setView('in');
      f?.reset();
      resetUp();
    });

    // Social login modal
    const sv = $('#sv');
    const pc = $('#pc');
    const se = $<HTMLInputElement>('#se');
    const spw = $<HTMLInputElement>('#spw');
    const sgo = $<HTMLButtonElement>('#sgo');
    const sg = root.querySelector<SVGPathElement>('#sg');
    const st2 = $('#st2');
    const sl2 = $('#sl2');
    let cp = '';

    const openSocial = (name: string) => {
      cp = name;
      const found = SOCIAL_PROVIDERS.find((s) => s[0] === name);
      if (found && sg) sg.setAttribute('d', found[1]);
      if (st2 && SOCIAL_LABELS[name]) st2.textContent = SOCIAL_LABELS[name][0];
      if (sl2 && SOCIAL_LABELS[name]) sl2.textContent = SOCIAL_LABELS[name][1];
      const sgoSpan = sgo?.querySelector('span');
      if (sgoSpan) sgoSpan.textContent = `Continue with ${name}`;
      [se, spw].forEach((el) => {
        if (!el) return;
        el.value = '';
        clr(el);
      });
      if (spw) spw.type = 'password';
      const spwToggle = $('[data-sh="spw"]');
      if (spwToggle) spwToggle.textContent = 'Show';
      pc?.classList.remove('fin');
      if (sv) {
        sv.hidden = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            sv.classList.add('on');
          });
        });
      }
      later(() => {
        if (window.matchMedia('(pointer:fine)').matches) {
          se?.focus({ preventScroll: true });
        }
      }, 750);
    };

    const closeSocial = () => {
      sv?.classList.remove('on');
      later(() => {
        if (sv && !sv.classList.contains('on')) sv.hidden = true;
      }, 320);
    };

    on(root, 'click', (ev) => {
      const target = ev.target as HTMLElement | null;
      const b = target?.closest<HTMLButtonElement>('.sb button');
      if (!b || b.classList.contains('pop') || !b.dataset.n) return;
      const name = b.dataset.n;
      b.classList.add('pop');
      later(() => {
        openSocial(name);
        later(() => b.classList.remove('pop'), 700);
      }, 520);
    });

    on($('#sx'), 'click', closeSocial);
    on(sv, 'click', (ev) => {
      if (ev.target === sv) closeSocial();
    });
    on(document, 'keydown', (ev) => {
      const e = ev as KeyboardEvent;
      if (e.key === 'Escape' && sv && !sv.hidden) closeSocial();
    });

    [se, spw].forEach((el) => on(el, 'input', () => clr(el)));

    on($('#sf'), 'submit', (ev) => {
      ev.preventDefault();
      if (!se || !spw || !sgo) return;
      const labelText = sl2?.textContent?.toLowerCase() || 'email';
      const a = chk(se, se.value.trim().length >= 3, `Enter your ${labelText}`);
      const b = chk(spw, spw.value.length >= 6, 'Password must be at least 6 characters');
      if (!(a && b)) {
        shake(pc);
        return;
      }
      sgo.classList.add('ld');
      later(() => {
        sgo.classList.remove('ld');
        pc?.classList.add('fin');
        later(() => {
          closeSocial();
          if (dh) dh.innerHTML = 'You’re <em>signed in</em>';
          if (dp) dp.textContent = `Signed in with ${cp}. Your retailer portal preview is ready.`;
          root.classList.add('ok');
        }, 1100);
      }, 1500);
    });

    ready();

    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
      timeouts.forEach((tid) => window.clearTimeout(tid));
      intervals.forEach((iid) => window.clearInterval(iid));
    };
  }, [initialMode]);

  // Pre-split "Welcome back to your money point" into letter spans with sequential --i indices
  let charIdx = 0;
  const renderSplitWords = (phrase: string) =>
    phrase.split(' ').map((word, wIdx) => (
      <React.Fragment key={`${word}-${wIdx}`}>
        <span className="w" aria-hidden="true">
          {Array.from(word).map((ch) => {
            const idx = charIdx++;
            return (
              <span key={idx} style={{ '--i': idx } as React.CSSProperties}>
                {ch}
              </span>
            );
          })}
        </span>{' '}
      </React.Fragment>
    ));

  const renderSocialRow = () => (
    <div className="soc">
      <div className="or">
        <span>or</span>
      </div>
      <button
        type="button"
        className="open-counter-btn"
        data-go="up"
      >
        <span>Open a FeonkPay counter</span>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <p className="note" />
    </div>
  );

  return (
    <div ref={rootRef} className="fp-auth-root">
      <div className="pg">
        <aside className="pn" id="pn" aria-hidden="true">
          <svg className="pm" viewBox="0 0 72 70">
            <path pathLength={100} d="M6 0V70" />
            <path pathLength={100} d="M0 6H48A18 18 0 0 1 48 42H34" />
            <path pathLength={100} d="M34 0V70" />
            <rect x="0" y="28" width="20" height="14" />
          </svg>
          <div className="bgx" aria-hidden="true">
            {COINS.map((coin, idx) => (
              <span
                key={idx}
                className={coin.w2 ? 'cn w2' : 'cn'}
                style={
                  {
                    left: coin.left,
                    '--s': coin.s,
                    '--t': coin.t,
                    '--d': coin.d,
                  } as React.CSSProperties
                }
              >
                ₹
              </span>
            ))}
          </div>
          <div className="pt">Your Growth, Our Technology</div>
          <div className="pb">
            <h2 className="sp" aria-label="Welcome back to your money point">
              {renderSplitWords('Welcome back to your')}
              <em>{renderSplitWords('money point')}</em>
            </h2>
          </div>
        </aside>

        <main className="fm">
          <div className="top">
            <a
              className="lg"
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              aria-label="FeonkPay Home"
            >
              <svg viewBox="0 0 72 70" aria-hidden="true">
                <path
                  d="M6 0V70M34 0V70M0 6H48A18 18 0 0 1 48 42H34"
                  fill="none"
                  stroke="#7d3bed"
                  strokeWidth="12"
                />
                <rect x="0" y="28" width="20" height="14" fill="#5ecd9f" />
              </svg>
              Feonk<b>Pay</b>
            </a>
            <a className="hl" href="tel:+919329031331">
              Helpline +91 93290 31331
            </a>
          </div>

          <div className="card">
            <div className="seg" id="seg">
              <i />
              <button type="button" data-go="in" className="on">
                Sign in
              </button>
              <button type="button" data-go="up">
                Create account
              </button>
            </div>

            <div className="in">
              <h1 className="rv" style={{ '--d': '.1s' } as React.CSSProperties}>
                Retailer <em>sign in</em>
              </h1>
              <p className="sub rv" style={{ '--d': '.18s' } as React.CSSProperties}>
                Welcome back. Sign in to manage your money point.
              </p>
              <form id="f" noValidate>
                <div className="f rv" style={{ '--d': '.26s' } as React.CSSProperties}>
                  <input
                    id="id"
                    type="text"
                    inputMode="text"
                    autoComplete="username"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="id">Mobile number or Gmail</label>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <div className="f rv" style={{ '--d': '.34s' } as React.CSSProperties}>
                  <input
                    id="pw"
                    type="password"
                    autoComplete="current-password"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="pw">Password</label>
                  <button className="sh" id="sh" type="button" aria-label="Show password">
                    Show
                  </button>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <div className="row rv" style={{ '--d': '.42s' } as React.CSSProperties}>
                  <label className="ck">
                    <input type="checkbox" />
                    <span />
                    Keep me signed in
                  </label>
                  <a href="#forgot" id="fg">
                    Forgot password?
                  </a>
                </div>
                <button
                  className="go rv"
                  style={{ '--d': '.5s' } as React.CSSProperties}
                  id="go"
                  type="submit"
                >
                  <span>Sign in</span>
                  <i className="sp2" />
                </button>
              </form>

              {renderSocialRow()}

              <div className="alt rv" style={{ '--d': '.58s' } as React.CSSProperties}>
                <span>
                  New to FeonkPay?{' '}
                  <a href="#signup" data-go="up">
                    Create account
                  </a>
                </span>
              </div>

              <div className="login-security-foot rv" style={{ '--d': '.64s' } as React.CSSProperties}>
                <p className="lsf-warn">
                  <strong>Never share your password or OTP.</strong> FeonkPay will never ask for it.
                </p>
                <p className="lsf-legal">
                  By continuing you agree to our{' '}
                  <a
                    href="/legal/terms-and-conditions"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/legal/terms-and-conditions');
                    }}
                  >
                    terms of use
                  </a>{' '}
                  and{' '}
                  <a
                    href="/legal/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/legal/privacy-policy');
                    }}
                  >
                    privacy policy
                  </a>
                  .
                </p>
              </div>

              <p className="note" id="nt">
                Forgot your password? Call the retailer helpline on +91 93290 31331 and we will
                help you reset it.
              </p>
            </div>

            <div className="upv">
              <div className="pr">
                <span id="sl">Step 1 of 3</span>
                <div className="tr">
                  <i id="bar" />
                </div>
              </div>

              <div className="stp on" id="s1">
                <h1>
                  What’s your <em>name?</em>
                </h1>
                <p className="sub">Let’s start with your name.</p>
                <div className="f">
                  <input
                    id="nm"
                    type="text"
                    autoComplete="name"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="nm">Your full name</label>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <button className="go" id="n1" type="button" disabled>
                  <span>Continue</span>
                </button>
                {renderSocialRow()}
              </div>

              <div className="stp" id="s2">
                <h1>
                  Verify your <em>contact</em>
                </h1>
                <p className="sub">
                  We’ll send a one-time code to each. Verify both to continue.
                </p>
                <div className="f hv">
                  <input
                    id="em"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="em">Email address</label>
                  <button className="vf" type="button" disabled>
                    Verify
                  </button>
                  <svg className="tk" viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <div className="f hv">
                  <input
                    id="ph"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    autoComplete="tel"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="ph">Mobile number</label>
                  <button className="vf" type="button" disabled>
                    Verify
                  </button>
                  <svg className="tk" viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <p className="ht" id="ht">
                  Both email and mobile number need to be verified.
                </p>
                <div className="bt">
                  <button className="gh" type="button" data-b="">
                    Back
                  </button>
                  <button className="go" id="n2" type="button" disabled>
                    <span>Next</span>
                  </button>
                </div>
              </div>

              <div className="stp" id="s3">
                <h1>
                  Set your <em>password</em>
                </h1>
                <p className="sub">
                  Choose a password you will remember. Use at least 6 characters.
                </p>
                <div className="f">
                  <input
                    id="p1"
                    type="password"
                    autoComplete="new-password"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="p1">Create password</label>
                  <button className="sh" type="button" data-sh="p1">
                    Show
                  </button>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <div className="sm" id="sm" data-s="0">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="f">
                  <input
                    id="p2"
                    type="password"
                    autoComplete="new-password"
                    spellCheck={false}
                    autoCorrect="off"
                    placeholder=" "
                  />
                  <label htmlFor="p2">Confirm password</label>
                  <button className="sh" type="button" data-sh="p2">
                    Show
                  </button>
                  <div className="msg" />
                  <div className="tl" />
                  <div className="ul" />
                </div>
                <div className="bt">
                  <button className="gh" type="button" data-b="">
                    Back
                  </button>
                  <button className="go" id="gu" type="button">
                    <span>Create account</span>
                    <i className="sp2" />
                  </button>
                </div>
              </div>

              <div className="alt">
                <span>
                  Already registered?{' '}
                  <a href="#signin" data-go="in">
                    Sign in
                  </a>
                </span>
              </div>
            </div>

            <div className="done">
              <svg viewBox="0 0 68 68">
                <circle cx="34" cy="34" r="30" />
                <path d="M21 35l9 9 17-19" />
              </svg>
              <h1 id="dh">
                You’re <em>signed in</em>
              </h1>
              <p id="dp">Your retailer portal preview is ready.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button
                  className="go"
                  type="button"
                  style={{
                    background: '#7d3bed',
                    color: '#fff',
                    borderColor: '#7d3bed',
                  }}
                  onClick={() => navigate('/dashboard/retailer')}
                >
                  <span>Open Retailer Dashboard Preview</span>
                </button>
                <button className="go" id="bk" type="button">
                  <span>Back to sign in</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Social Sign-in Modal */}
      <div className="ov" id="sv" hidden role="dialog" aria-modal="true" aria-labelledby="st2">
        <div className="pc" id="pc">
          <button className="ox" id="sx" type="button" aria-label="Close">
            ✕
          </button>
          <div className="pi">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path id="sg" d="" />
            </svg>
          </div>
          <h3 id="st2">Sign in</h3>
          <p>to continue to FeonkPay</p>
          <form id="sf" noValidate>
            <div className="f">
              <input
                id="se"
                type="text"
                autoComplete="username"
                spellCheck={false}
                autoCorrect="off"
                placeholder=" "
              />
              <label htmlFor="se" id="sl2">
                Email
              </label>
              <div className="msg" />
              <div className="tl" />
              <div className="ul" />
            </div>
            <div className="f">
              <input
                id="spw"
                type="password"
                autoComplete="current-password"
                spellCheck={false}
                autoCorrect="off"
                placeholder=" "
              />
              <label htmlFor="spw">Password</label>
              <button className="sh" type="button" data-sh="spw">
                Show
              </button>
              <div className="msg" />
              <div className="tl" />
              <div className="ul" />
            </div>
            <button className="go" id="sgo" type="submit">
              <span>Continue</span>
              <i className="sp2" />
            </button>
          </form>
          <div className="sok">
            <svg viewBox="0 0 68 68">
              <circle cx="34" cy="34" r="30" />
              <path d="M21 35l9 9 17-19" />
            </svg>
            Signed in
          </div>
        </div>
      </div>

      {/* Gooey 6-Digit OTP Verification Modal */}
      <div className="ov" id="ov" hidden role="dialog" aria-modal="true" aria-labelledby="ot">
        <div className="oc" id="oc">
          <button className="ox" id="ox" type="button" aria-label="Close">
            ✕
          </button>
          <h3 id="ot">Verify</h3>
          <p id="od" />
          <div className="os" id="os">
            <svg className="gf" aria-hidden="true">
              <filter
                id="goo"
                x="-10%"
                y="-45%"
                width="120%"
                height="190%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="s" />
                <feColorMatrix
                  in="s"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 22 -10"
                  result="sh"
                />
                <feMorphology in="sh" operator="erode" radius="1.5" result="in" />
                <feComposite in="sh" in2="in" operator="out" result="ed" />
                <feFlood id="fr" result="rc" />
                <feComposite in="rc" in2="ed" operator="in" result="rim" />
                <feFlood id="fw" result="wc" />
                <feComposite in="wc" in2="in" operator="in" result="well" />
                <feMerge>
                  <feMergeNode in="well" />
                  <feMergeNode in="rim" />
                </feMerge>
              </filter>
            </svg>
            <div className="gl">
              {[0, 1, 2, 3, 4, 5].map((j) => (
                <i key={j} style={{ '--j': j } as React.CSSProperties} />
              ))}
            </div>
            {[0, 1, 2, 3, 4, 5].map((j) => (
              <div key={j} className="cl" style={{ '--j': j } as React.CSSProperties}>
                <input
                  className="ob"
                  inputMode="numeric"
                  maxLength={1}
                  autoComplete="one-time-code"
                  aria-label={`Digit ${j + 1}`}
                  placeholder=" "
                />
                <b className="dt" />
              </div>
            ))}
            <div className="ls">
              <i />
            </div>
            <div className="vk">
              <svg viewBox="0 0 16 16">
                <path d="M3.2 8.4l3.1 3.1 6.5-7" />
              </svg>
              Verified
            </div>
          </div>
          <div className="oe" id="oe" />
          <button className="rs" id="rs" type="button">
            Resend in 30s
          </button>
          <p className="dm">Demo mode: use code 123456</p>
          <div className="oo">
            <svg viewBox="0 0 68 68">
              <circle cx="34" cy="34" r="30" />
              <path d="M21 35l9 9 17-19" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
