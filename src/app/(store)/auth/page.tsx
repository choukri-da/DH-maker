'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const EMAIL_DRAFT_KEY = 'draft:auth-email';

function readEmailDraft() {
  try {
    return window.localStorage.getItem(EMAIL_DRAFT_KEY) ?? '';
  } catch {
    return '';
  }
}

function writeEmailDraft(value: string) {
  try {
    if (value) window.localStorage.setItem(EMAIL_DRAFT_KEY, value);
    else window.localStorage.removeItem(EMAIL_DRAFT_KEY);
  } catch {
    // Storage can be unavailable (private mode); the form still works without it.
  }
}

export default function AuthPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone: 'info' | 'error' } | null>(null);
  const [loading, setLoading] = useState(false);

  // Restore the e-mail typed before a refresh or accidental navigation (never the password).
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      const saved = readEmailDraft();
      if (active && saved) setEmail(current => current || saved);
    });
    return () => { active = false; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // Create the browser client only on submit so nothing initializes while Next.js prerenders this page.
      const supabase = createClient();

      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email: email.trim(), password });
        if (error) setMessage({ text: error.message, tone: 'error' });
        else {
          writeEmailDraft('');
          setMessage({ text: 'Vérifiez votre boîte mail pour confirmer votre compte.', tone: 'info' });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) setMessage({ text: error.message, tone: 'error' });
        else {
          writeEmailDraft('');
          router.push('/');
          router.refresh();
        }
      }
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : 'Connexion impossible pour le moment. Réessayez dans un instant.', tone: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="ap-page ap-auth">
      <div className="ap-auth-card" data-reveal="scale">
        <h1 className="ap-h3">{isSignUp ? 'Créer un compte' : 'Se connecter à D.H-maker'}</h1>
        <p className="ap-muted">{isSignUp ? 'Quelques secondes suffisent.' : 'Retrouvez vos favoris et votre panier.'}</p>

        <form onSubmit={handleSubmit} className="ap-form">
          <label className="ap-field">
            <span>Adresse e-mail</span>
            <input type="email" required autoComplete="email" inputMode="email" placeholder="nom@exemple.com" value={email} onChange={(e) => { setEmail(e.target.value); writeEmailDraft(e.target.value); }} />
          </label>
          <label className="ap-field">
            <span>Mot de passe</span>
            <div className="ap-field-wrap">
              <input type={showPassword ? 'text' : 'password'} required minLength={isSignUp ? 6 : undefined} autoComplete={isSignUp ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPassword(v => !v)} aria-pressed={showPassword} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} title={showPassword ? 'Masquer' : 'Afficher'}>
                {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </label>
          <button type="submit" disabled={loading} className="ap-btn ap-btn-block">
            {loading ? 'Un instant…' : isSignUp ? 'Créer mon compte' : 'Se connecter'}
          </button>
        </form>

        {message && <p role={message.tone === 'error' ? 'alert' : 'status'} className={`ap-note ap-note-${message.tone}`}>{message.text}</p>}

        <button type="button" onClick={() => { setIsSignUp(!isSignUp); setMessage(null); }} className="ap-link ap-switch">
          {isSignUp ? 'Vous avez déjà un compte ? Se connecter' : 'Pas encore de compte ? En créer un'}
        </button>
      </div>
    </main>
  );
}
