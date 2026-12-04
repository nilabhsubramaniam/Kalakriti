import { Landmark, MapPin, ExternalLink } from 'lucide-react';
import { biharTourism } from '@/lib/states/biharTourism';
import { HomeImage as Image } from '@/components/language/HomeCopy';
import { TranslatedArticle, LanguageNav, LanguageAnchor } from '@/components/language/TranslatedArticle';
import { copy, copyList, hindi } from '@/lib/language/bihar';
import Link from 'next/link';
import { stateThemeVars } from '@/lib/states/theme';
import { biharArticles, biharCraftHref } from '@/lib/states/biharNavigation';
import type { StatePage } from '@/lib/states/types';

/** A concise district-led entry point; collections and reading have their own pages. */
export default function BiharJournal({ page }: { page: StatePage }) {
  const crafts = page.crafts ?? [];
  const makingIds = ['madhubani', 'sikki', 'makhana', 'tussar', 'sujani'];

  return <TranslatedArticle className="kk-bihar-journal" data-state="bihar" style={stateThemeVars('Bihar')}>
    <LanguageNav className="kk-bj-nav" aria-label="Bihar page sections" hindiLabel="बिहार पृष्ठ के अनुभाग"><div><a href="#crafts">{copy("Living crafts")}</a><a href="#culture">{copy("The painted story")}</a><a href="#experiences">{copy("The making")}</a><a href="#visit">{copy("Beyond the courtyard")}</a></div></LanguageNav>
    <header className="kk-bj-hero kk-bj-section">
      <div className="kk-bj-hero-copy">
        <p className="kk-bj-eyebrow">{copy("Bihar · The Mithila chapter")}</p>
        <p className="kk-bj-native" lang="mai">मिथिलाक माटि</p>
        <h1>{copy("Mithila,")}<br /><em>{copy("in every line.")}</em></h1>
        <p className="kk-bj-intro">{copy("Discover Bihar through its paintings, textiles and handmade traditions. Choose a craft, find its district and follow what interests you.")}</p>
        <div className="kk-bj-actions"><a className="kk-bj-button" href="#crafts">{copy("Explore the crafts")}</a><a className="kk-bj-text-link" href="#culture">{copy("From the journal")}</a></div>
        <p className="kk-bj-hero-note">{copy("Rooted in Bihar. Made to be remembered.")}</p>
      </div>
      {page.hero && <figure className="kk-bj-hero-art"><Image src={page.hero.src} alt={page.hero.alt} hindiAlt={hindi(page.hero.alt)} width={page.hero.width} height={page.hero.height} priority sizes="(min-width: 901px) 52vw, 100vw" /></figure>}
    </header>

    <section className="kk-bj-section" id="crafts" aria-labelledby="bihar-crafts-title">
      <header className="kk-bj-heading"><p className="kk-bj-eyebrow">{copy("Choose a craft. Discover its place.")}</p><h2 id="bihar-crafts-title">{copy("Many crafts. One living landscape.")}</h2><p>{copy("Browse collections by craft and district, from Mithila painting to Bhagalpur silk.")}</p></header>
      <div className="kk-bj-crafts">{crafts.map(craft => <Link className="kk-bj-craft kk-bj-collection-link" id={`craft-${craft.id}`} href={biharCraftHref(craft.id)} key={craft.id}>
        {craft.image && <div className="kk-bj-craft-image"><Image src={craft.image.src} alt={craft.image.alt} hindiAlt={hindi(craft.image.alt)} fill sizes="(min-width: 901px) 370px, (min-width: 641px) 45vw, 100vw" /></div>}
        <div className="kk-bj-craft-copy"><p className="kk-bj-eyebrow">{copy(page.districts?.find(district => district.id === craft.district)?.name ?? craft.district)} {' '}{copy("· Bihar")}</p><h3>{copy(craft.name)}</h3>{craft.native && <p className="kk-bj-craft-native" lang="hi">{craft.native}</p>}<span className="kk-bj-craft-action">{copy("View collection")}</span></div>
      </Link>)}</div>
    </section>

    <section className="kk-bj-section" id="culture" aria-labelledby="bihar-culture-title">
      <header className="kk-bj-heading"><p className="kk-bj-eyebrow">{copy("From the Mithila journal")}</p><h2 id="bihar-culture-title">{copy("The home was the first canvas.")}</h2><p>{copy("Choose a story to understand the art, its history and the details within it.")}</p></header>
      <div className="kk-bj-reading-list">{biharArticles.map(article => <Link className="kk-bj-reading-link" key={article.slug} href={`/state/bihar/journal/${article.slug}`}>
        <div className="kk-bj-reading-image"><Image src={article.image.src} alt={`Artwork accompanying ${article.title.toLowerCase()}`} hindiAlt={hindi(article.title) + " — लेख का कलात्मक चित्रण"} fill sizes="(min-width: 641px) 160px, 90px" /></div><div><h3>{copy(article.title)}</h3><p>{copy(article.excerpt)}</p><span className="kk-bj-small">{copy("Read article")}</span></div>
      </Link>)}</div>
    </section>

    <section className="kk-bj-section" id="experiences" aria-labelledby="bihar-making-title">
      <header className="kk-bj-heading"><p className="kk-bj-eyebrow">{copy("Look a little closer")}</p><h2 id="bihar-making-title">{copy("The beauty is in the making.")}</h2><p>{copy("Follow the material to understand the tools and techniques behind each craft.")}</p></header>
      <div className="kk-bj-experiences">{makingIds.map(id => {
        const craft = crafts.find(item => item.id === id);
        if (!craft) return null;
        return <Link className="kk-bj-experience kk-bj-collection-link" href={`${biharCraftHref(id)}#process`} key={id}>
          {craft.image && <div className="kk-bj-experience-image"><Image src={craft.image.src} alt={craft.image.alt} hindiAlt={hindi(craft.image.alt)} fill sizes="(min-width: 901px) 350px, (min-width: 641px) 45vw, 100vw" /></div>}
          <div><p className="kk-bj-eyebrow">{copy(craft.district)}</p><h3>{copy(craft.name)}</h3><span className="kk-bj-craft-action">{copy("See the process")}</span></div>
        </Link>;
      })}</div>
    </section>

    <section className="kk-bj-section" id="visit" aria-labelledby="bihar-visit-title">
      <div className="kk-bj-places-panel"><header className="kk-bj-heading"><p className="kk-bj-eyebrow">{copy("Discover Bihar · Places & journeys")}</p><h2 id="bihar-visit-title">{copy("Beyond the painted courtyard.")}</h2><p>{copy("Stay a little longer. Discover sacred landmarks, ancient learning and the hills beyond Bihar’s craft villages.")}</p></header><div className="kk-tourism-grid">{biharTourism.map(place => <article className="kk-tourism-card" key={place.name}><Landmark className="kk-tourism-landmark" size={40} strokeWidth={1.2} aria-hidden="true" /><p className="kk-bj-eyebrow">{copy(place.theme)}</p><h3>{copy(place.name)}</h3><p className="kk-tourism-district"><MapPin size={15} aria-hidden="true" />{copy(place.district)}{copy(", Bihar")}</p><p>{copy(place.description)}</p><p className="kk-tourism-highlights">{copy(place.highlights)}</p><LanguageAnchor hindiLabel={hindi(place.name) + " को बिहार पर्यटन पर जानें (नए टैब में खुलता है)"} href={place.href} target="_blank" rel="noopener noreferrer" aria-label={`Explore ${place.name} on Bihar Tourism (opens in a new tab)`}>{copy("Explore")}{' '}{copy(place.name)}<ExternalLink size={15} aria-hidden="true" /></LanguageAnchor></article>)}</div><div className="kk-tourism-more"><h3>{copy("More places to discover")}</h3><p>{copyList(page.destinations?.filter(place => !['d-bodhgaya', 'd-nalanda', 'd-rajgir'].includes(place.id)).map(place => place.name) ?? [])}</p><a href="https://tourism.bihar.gov.in/en/destinations" target="_blank" rel="noopener noreferrer">{copy("Plan your journey with Bihar Tourism")}<ExternalLink size={15} aria-hidden="true" /></a></div></div>
    </section>

    <section className="kk-bj-section kk-bj-closing" aria-labelledby="bihar-closing-title"><div><p className="kk-bj-native" lang="mai">मिथिलाक माटि</p><h2 id="bihar-closing-title">{copy("Every line keeps")}<br /><em>{copy("a story alive.")}</em></h2><p>{copy("Find a craft that speaks to you, then discover the place behind it.")}</p><div className="kk-bj-actions"><a className="kk-bj-button" href="#crafts">{copy("Browse the collections")}</a><Link className="kk-bj-text-link" href="/explore">{copy("Discover another region")}</Link></div></div></section>
  </TranslatedArticle>;
}
