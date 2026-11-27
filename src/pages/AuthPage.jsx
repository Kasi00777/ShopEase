import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { categories } from '../Data.jsx';

const ACCOUNT_KEY = 'shopease-accounts';

function getAccounts() {
  try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY)) || []; } catch { return []; }
}

function PasswordField({ label, value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false);
  return <label className="auth-field">{label}<span className="password-wrap"><input required type={visible ? 'text' : 'password'} value={value} onChange={onChange} autoComplete={autoComplete} minLength="8" /><button type="button" className="password-toggle" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}><i className={`bi ${visible ? 'bi-eye-slash' : 'bi-eye'}`} /></button></span></label>;
}

export default function AuthPage({ onLogin }) {
  const location = useLocation();
  const navigate = useNavigate();
  const mode = location.pathname === '/signup' ? 'signup' : location.pathname === '/forgot-password' ? 'forgot' : 'login';
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirm: '' });
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const resetMessage = () => setMessage(null);

  const submit = (event) => {
    event.preventDefault();
    resetMessage();
    const accounts = getAccounts();
    if (mode === 'signup') {
      if (form.password !== form.confirm) return setMessage({ type: 'error', text: 'Those passwords don’t match. Please try again.' });
      if (!/^[6-9]\d{9}$/.test(form.mobile.replace(/\D/g, ''))) return setMessage({ type: 'error', text: 'Enter a valid 10-digit Indian mobile number.' });
      if (accounts.some((account) => account.email.toLowerCase() === form.email.toLowerCase())) return setMessage({ type: 'error', text: 'An account with this email already exists. Please sign in.' });
      const account = { name: form.name.trim(), email: form.email.trim().toLowerCase(), mobile: form.mobile.trim(), password: form.password };
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify([...accounts, account]));
      onLogin({ name: account.name, email: account.email, mobile: account.mobile });
      navigate('/');
    } else if (mode === 'login') {
      setBusy(true);
      window.setTimeout(() => {
        const account = accounts.find((entry) => entry.email.toLowerCase() === form.email.trim().toLowerCase() && entry.password === form.password);
        if (form.email.trim().toLowerCase() === 'demo@shopease.in' && form.password === (localStorage.getItem('shopease-demo-password') || 'ShopEase123')) {
          onLogin({ name: 'ShopEase Guest', email: 'demo@shopease.in', mobile: '' });
          navigate('/');
        } else if (account) {
          onLogin({ name: account.name, email: account.email, mobile: account.mobile });
          navigate('/');
        } else {
          setMessage({ type: 'error', text: 'We couldn’t find a match. Check your details or create an account.' });
        }
        setBusy(false);
      }, 350);
    } else {
      const account = accounts.find((entry) => entry.email.toLowerCase() === form.email.trim().toLowerCase());
      if (!account && form.email.trim().toLowerCase() !== 'demo@shopease.in') return setMessage({ type: 'error', text: 'No account found for this email. Please check the address or sign up.' });
      setMessage({ type: 'success', text: 'Email verified for this demo. Choose a new password below to finish resetting it.' });
      setForm((current) => ({ ...current, confirm: 'reset-ready' }));
    }
  };

  const completeReset = (event) => {
    event.preventDefault();
    if (form.password.length < 8) return setMessage({ type: 'error', text: 'Choose a password with at least 8 characters.' });
    const accounts = getAccounts();
    const accountIndex = accounts.findIndex((entry) => entry.email.toLowerCase() === form.email.trim().toLowerCase());
    if (accountIndex >= 0) {
      accounts[accountIndex].password = form.password;
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
    }
    if (form.email.trim().toLowerCase() === 'demo@shopease.in') {
      localStorage.setItem('shopease-demo-password', form.password);
      setMessage({ type: 'success', text: 'Password updated for your demo session. You can now sign in.' });
      return;
    }
    setMessage({ type: 'success', text: 'Your password has been updated. You can now sign in.' });
    window.setTimeout(() => navigate('/login'), 1500);
  };

  const isResetting = mode === 'forgot' && form.confirm === 'reset-ready';
  const copy = mode === 'signup'
    ? ['Make room for good finds.', 'Create your ShopEase account and discover things you’ll love, all in one thoughtful place.']
    : mode === 'forgot'
      ? ['Let’s get you back.', 'Enter the email linked to your account and we’ll help you reset your password.']
      : ['Your next favorite is waiting.', 'Sign in for thoughtful finds, a smoother checkout, and all your orders in one place.'];

  return (
    <main className="auth-screen">
      <header className="auth-topbar"><Link className="brand" to="/login"><span className="brand-mark"><i className="bi bi-bag-heart-fill" /></span><span>shop<span>ease</span><small>GOOD FINDS. GOOD FEELING.</small></span></Link><span className="auth-help">Need a hand? <a href="mailto:hello@shopease.example">We're here to help</a></span></header>
      <div className="auth-body">
        <aside className="auth-story"><div className="auth-story-image" /><div className="auth-story-content"><span className="eyebrow">A LITTLE MORE YOU</span><h1>{copy[0]}</h1><p>{copy[1]}</p><div className="auth-perks"><span><i className="bi bi-box-seam" /> Free delivery over ₹1,499</span><span><i className="bi bi-arrow-repeat" /> Easy 7-day returns</span></div></div><div className="auth-story-dots"><i /><i /><i /></div></aside>
        <section className="auth-panel">
          <div className="auth-form-head"><span className="eyebrow">{mode === 'signup' ? 'JOIN SHOP EASE' : mode === 'forgot' ? 'ACCOUNT RECOVERY' : 'WELCOME BACK'}</span><h2>{mode === 'signup' ? 'Create your account' : mode === 'forgot' ? 'Reset your password' : 'Sign in to ShopEase'}</h2><p>{mode === 'signup' ? 'A better everyday starts here.' : mode === 'forgot' ? 'It happens. Let’s get you back in.' : 'Good to have you back.'}</p></div>
          {message && <div className={`auth-message ${message.type}`} role="status"><i className={`bi ${message.type === 'error' ? 'bi-exclamation-circle' : 'bi-check-circle'}`} />{message.text}</div>}
          {mode === 'forgot' && !isResetting ? (
            <form onSubmit={submit} className="auth-form">
              <label className="auth-field">Email address<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              <button className="btn-primary-wide" type="submit">Continue <i className="bi bi-arrow-right" /></button>
              <Link className="auth-back" to="/login"><i className="bi bi-arrow-left" /> Back to sign in</Link>
            </form>
          ) : isResetting ? (
            <form onSubmit={completeReset} className="auth-form">
              <PasswordField label="New password" value={form.password} onChange={set('password')} autoComplete="new-password" />
              <p className="auth-hint">Use at least 8 characters.</p>
              <button className="btn-primary-wide" type="submit">Update password <i className="bi bi-arrow-right" /></button>
            </form>
          ) : (
            <form onSubmit={submit} className="auth-form">
              {mode === 'signup' && <>
                <label className="auth-field">Full name<input required minLength="2" value={form.name} onChange={set('name')} autoComplete="name" placeholder="How should we call you?" /></label>
                <label className="auth-field">Mobile number<input required type="tel" inputMode="numeric" pattern="[0-9]{10}" value={form.mobile} onChange={set('mobile')} autoComplete="tel" placeholder="10-digit mobile number" /></label>
              </>}
              <label className="auth-field">Email address<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              <PasswordField label="Password" value={form.password} onChange={set('password')} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
              {mode === 'signup' && <PasswordField label="Confirm password" value={form.confirm} onChange={set('confirm')} autoComplete="new-password" />}
              {mode === 'login' && <div className="auth-inline-row"><label className="remember-check"><input type="checkbox" /> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>}
              {mode === 'signup' && <p className="auth-terms">By creating an account, you agree to our <Link to="/about">Terms of Service</Link> and Privacy Policy.</p>}
              <button className="btn-primary-wide" type="submit" disabled={busy}>{busy ? 'Signing you in…' : mode === 'signup' ? 'Create account' : 'Sign in'} <i className="bi bi-arrow-right" /></button>
              {mode === 'login' && <button className="demo-login" type="button" onClick={() => { setForm({ ...form, email: 'demo@shopease.in', password: 'ShopEase123' }); onLogin({ name: 'ShopEase Guest', email: 'demo@shopease.in', mobile: '' }); navigate('/'); }}>Explore with a demo account</button>}
            </form>
          )}
          {mode !== 'forgot' && <p className="auth-switch">{mode === 'signup' ? 'Already have an account?' : 'New to ShopEase?'} <Link to={mode === 'signup' ? '/login' : '/signup'}>{mode === 'signup' ? 'Sign in' : 'Create an account'}</Link></p>}
          <p className="demo-disclaimer"><i className="bi bi-info-circle" /> Demo store: authentication is saved in this browser only and is not secure production authentication.</p>
        </section>
      </div>
      <footer className="auth-footer"><span>© {new Date().getFullYear()} ShopEase</span><span><i className="bi bi-shield-check" /> Your details stay on this device</span><span>{categories.map((category) => category.name).slice(0, 2).join(' · ')}</span></footer>
    </main>
  );
}
