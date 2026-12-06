import { GeneralArticle, GeneralNav, GeneralText } from '@/components/language/GeneralCopy';
import Link from 'next/link';
import { Map } from 'lucide-react';
import AccountForm from '@/components/account/AccountForm';
import AccountBackdrop from '@/components/account/AccountBackdrop';
import { Motif } from '@/components/ornament/Motifs';
import { type AccountMode } from '@/lib/account/validation';
import { stateThemeVars } from '@/lib/states/theme';

const HEADINGS: Record<AccountMode, { eyebrow: string; title: string; lead: string }> = {
  signin: {
    eyebrow: 'Welcome back',
    title: 'Your next discovery awaits.',
    lead: 'Step back into a world of craft, culture and the stories behind them.',
  },
  signup: {
    eyebrow: 'Begin your journey',
    title: 'Make room for something meaningful.',
    lead: 'A place for your curiosity. Start your Kalakriti journey here.',
  },
};

/** Static Mithila shell; localized text, backdrop and form hydrate independently. */
export default function AccountShell({ mode }: { mode: AccountMode }) {
  const heading = HEADINGS[mode];
  return <GeneralArticle className="kk-auth-page kk-auth-immersive" data-account-mode={mode} style={stateThemeVars('Bihar')}>
    <div className="kk-auth-layout">
      <AccountBackdrop />
      <section className="kk-auth-card" aria-labelledby="account-title">
        <div className="kk-auth-card-heading"><Motif name="fish" size={34} strokeWidth={1.3} className="kk-auth-mark" /><p className="kk-auth-eyebrow"><GeneralText source={heading.eyebrow} /></p></div>
        <h1 id="account-title"><GeneralText source={heading.title} /></h1>
        <p className="kk-auth-lead"><GeneralText source={heading.lead} /></p>
        <GeneralNav className="kk-auth-switch" aria-label="Account">
          <Link href="/login" aria-current={mode === 'signin' ? 'page' : undefined}><GeneralText source="Sign in" /></Link>
          <Link href="/signup" aria-current={mode === 'signup' ? 'page' : undefined}><GeneralText source="Create account" /></Link>
        </GeneralNav>
        <AccountForm key={mode} mode={mode} />
        <p className="kk-auth-alt">{mode === 'signin' ? <><GeneralText source="New to Kalakriti?" />{' '}<Link href="/signup"><GeneralText source="Create an account" /></Link></> : <><GeneralText source="Already have an account?" />{' '}<Link href="/login"><GeneralText source="Sign in" /></Link></>}</p>
      </section>
    </div>
    <footer className="kk-auth-page-footer"><p><GeneralText source="Rooted in Mithila. Open to India." /></p><Link href="/explore"><GeneralText source="Keep exploring" /><Map size={15} aria-hidden="true" /></Link></footer>
  </GeneralArticle>;
}
