import Head from 'next/head'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import RoundedButton from '../components/buttons/roundedButton'
import H1 from '../components/fonts/H1'
import H2 from '../components/fonts/H2'
import H3 from '../components/fonts/H3'
import H5 from '../components/fonts/H5'
import P from '../components/fonts/P'
import TITLE from '../components/fonts/TITLE'
import BelarusMap from '../components/give/BelarusMap'
import GiveForm from '../components/give/GiveForm'
import BarNText from '../components/texts/barNText'
import TwoProgressOfHundred from '../components/texts/twoProgressOfHundred'
import buttonStyles from '../styles/Donate/ColorDonate.module.css'
import styles from '../styles/EndOfYearGift/EndOfYearGift.module.css'
import theme from '../styles/theme'
import { CHURCH_CAPTION, GIFT_AMOUNTS, GIFT_AMOUNTS_LOW, GOAL_DOLLARS, QUESTIONS_CONTACT, RAISED_DOLLARS } from '../tools/banquetGiving'
import { reportYearEndGiftExposure } from '../tools/reportDonation'
import routeSeo from '../tools/seo/routes'
import {
   YEAR_END_GIFT_AD_SOURCE,
   YEAR_END_GIFT_PATH,
   YEAR_END_GIFT_VARIANT_COOKIE,
   isYearEndGiftVariant,
   yearEndGiftFormKey,
} from '../tools/yearEndGiftExperiment'

const WHITE = theme.colors.WHITE;
const LIGHT_BLUE = '#a7e6eb';
const { title: pageTitle, description: pageDescription, ogImage } = routeSeo.getRouteSeo(YEAR_END_GIFT_PATH);

const heroPhotos = [
   {
      src: '/img/giving-tuesday/pastors.jpg',
      alt: 'Pastors from different churches in Belarus standing together, holding Bibles',
   },
   {
      src: '/img/giving-tuesday/festival-arena.jpg',
      alt: 'A full arena in Minsk during the May 2026 Festival of Hope outreach service',
   },
   {
      src: '/img/gallery/general/pastor_conference.jpg',
      alt: 'Pastors from different churches in Belarus standing together, holding Bibles',
   },
   {
      src: 'https://byelorussianmission.org/_next/image?url=https%3A%2F%2Fmcusercontent.com%2F1e09f93cfd48188e8277f2119%2Fimages%2F0d91cd8a-2c15-0d75-d3ca-c60c9c75de9a.jpg&w=1920&q=75',
      alt: 'A young man in Belarus reading a Bible storybook',
   }
];

const stats = [
   { lead: 'Nearly', number: '31,000', text: 'came to hear the gospel in Minsk' },
   { lead: 'More than', number: '2,000', text: 'responded' },
   { lead: 'Nearly', number: '700', text: 'churches took part' },
];

const gifts = [
   {
      title: '$10',
      text: 'puts an illustrated Bible in someone’s hands—and on average, seven people read each copy.',
      image: '/img/giving-tuesday/bibles.jpg',
      alt: 'Children in Belarus looking at stacks of illustrated Bibles',
   },
   {
      title: '$50 a month',
      text: 'cares for one child in a Christian foster family. Today, 660 children live in these homes.',
      image: '/img/giving-tuesday/foster-family.jpg',
      alt: 'A Christian foster family in Belarus holding Bibles and gift bags',
   },
   {
      title: '50 day care centers',
      text: 'give children at risk a hot meal, help with homework, and Bible lessons.',
      image: '/img/giving-tuesday/daycare-meal.jpg',
      alt: 'Boys eating hot meals at a Christian day care center in Belarus',
   },
];

const faqItems = [
   {
      question: 'How will my year-end gift be used in Belarus?',
      answer:
         'Year-end gifts support local church construction, illustrated Bibles, Christian foster families caring for 660 children, and 50 day care centers serving children at risk across Belarus.',
   },
   {
      question: 'How are new church buildings funded?',
      answer:
         'Each church building costs $100,000 to $200,000. Local believers raise 40% of the cost, and Byelorussian Mission funds the remaining 60%. Five buildings are currently under way.',
   },
   {
      question: 'Is my year-end donation tax-deductible?',
      answer:
         'Yes. Byelorussian Mission, Inc. is a US 501(c)(3) nonprofit accredited by the Evangelical Council for Financial Accountability (ECFA) since 2019, with public Form 990s. Gifts made before midnight on December 31 count for 2026.',
   },
   {
      question: 'Can I give by check instead of online?',
      answer: `Yes. Make checks payable to Byelorussian Mission, Inc., postmarked by December 31, and mail to 3395 Chamblee Gap Road, Cumming, GA 30040.${
         QUESTIONS_CONTACT ? ` Questions? Call ${QUESTIONS_CONTACT.name} at ${QUESTIONS_CONTACT.phone}.` : ''
      }`,
   },
];

const dollars = (amount) => `$${amount.toLocaleString('en-US')}`;

export function getServerSideProps({ req, res, query }) {
   if (query.ab_source !== YEAR_END_GIFT_AD_SOURCE) return { props: { variant: null } };

   res.setHeader('Cache-Control', 'private, no-store');
   const savedVariant = req.cookies[YEAR_END_GIFT_VARIANT_COOKIE];
   if (isYearEndGiftVariant(savedVariant)) return { props: { variant: savedVariant } };

   const variant = Math.random() < 0.5 ? 'A' : 'B';
   const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
   res.setHeader('Set-Cookie', `${YEAR_END_GIFT_VARIANT_COOKIE}=${variant}; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax${secure}`);
   return { props: { variant } };
}

export default function EndOfYearGift({ variant }) {
   const percentRaised = RAISED_DOLLARS ? Number(((100 * RAISED_DOLLARS) / GOAL_DOLLARS).toFixed(1)) : null;
   const [activePhoto, setActivePhoto] = useState(0);
   const [isPaused, setIsPaused] = useState(false);

   useEffect(() => {
      if (variant) reportYearEndGiftExposure(variant);
   }, [variant]);

   useEffect(() => {
      if (isPaused || heroPhotos.length <= 1) return undefined;
      const timer = setInterval(() => {
         setActivePhoto((prev) => (prev + 1) % heroPhotos.length);
      }, 4500);
      return () => clearInterval(timer);
   }, [isPaused]);

   const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
         {
            '@type': 'Organization',
            name: 'Byelorussian Mission, Inc.',
            nonprofitStatus: '501(c)(3)',
            address: {
               '@type': 'PostalAddress',
               streetAddress: '3395 Chamblee Gap Road',
               addressLocality: 'Cumming',
               addressRegion: 'GA',
               postalCode: '30040',
               addressCountry: 'US',
            },
            ...(QUESTIONS_CONTACT?.phone ? { telephone: QUESTIONS_CONTACT.phone } : {}),
         },
         {
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
               '@type': 'Question',
               name: item.question,
               acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.answer,
               },
            })),
         },
      ],
   };

   return (
      <>
         <Head>
            <meta property="og:site_name" content="Byelorussian Mission, Inc." />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={pageTitle} />
            <meta name="twitter:description" content={pageDescription} />
            <meta name="twitter:image" content={ogImage} />
            <script
               type="application/ld+json"
               dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
         </Head>

         <div className={styles.page}>
            <div className={styles.gradient}>
               <section className={styles.hero} aria-label="Year-End Gift Overview">
                  <div className={styles.heroMapBg} aria-hidden="true">
                     <BelarusMap />
                  </div>

                  <div className={styles.heroText}>
                     <TITLE text="Year-End Gift · Give Before December 31, 2026" color={WHITE} />
                     <H1 text="The doors in Belarus are wide open" color={WHITE} />
                     <P
                        color={WHITE}
                        text="Before December 31, your tax-deductible year-end gift helps provide local churches, Bibles, and children’s care where new believers can grow."
                     />
                     <div className={styles.heroActions}>
                        <a className={styles.heroButton} href="#give">
                           <RoundedButton text="Give before Dec 31" passedStyle={buttonStyles.submitButtonWhite} callBackFunction={null} />
                        </a>
                     </div>
                  </div>

                  <div
                     className={styles.heroGallery}
                     onMouseEnter={() => setIsPaused(true)}
                     onMouseLeave={() => setIsPaused(false)}
                  >
                     <div className={styles.heroSlides}>
                        {heroPhotos.map((photo, index) => (
                           <img
                              key={photo.src}
                              src={photo.src}
                              alt={photo.alt}
                              fetchPriority={index === 0 ? 'high' : undefined}
                              className={`${styles.heroSlide} ${index === activePhoto ? styles.heroSlideActive : ''}`}
                           />
                        ))}
                     </div>
                     <div className={styles.heroDots} role="group" aria-label="Ministry photos">
                        {heroPhotos.map((photo, index) => (
                           <button
                              key={photo.src}
                              type="button"
                              aria-label={`Show photo ${index + 1}`}
                              aria-pressed={index === activePhoto}
                              className={`${styles.heroDot} ${index === activePhoto ? styles.heroDotActive : ''}`}
                              onClick={() => setActivePhoto(index)}
                           />
                        ))}
                     </div>
                  </div>
               </section>

               <section className={styles.section}>
                  <div className={styles.storyWithStats}>
                     <div className={styles.storyLeft}>
                        <div className={styles.storyHeading}>
                           <H2 text="How we got here" color={WHITE} style={{ textAlign: 'left' }} />
                        </div>
                        <div className={`${styles.text} ${styles.storyCopy}`}>
                           <div className={styles.storyLead}>
                              <P
                                 color={WHITE}
                                 text="For twelve years, we have helped train pastors across Belarus. Over that time, churches of different denominations began to work side by side."
                              />
                           </div>
                           <div className={styles.storyBody}>
                              <P
                                 color={WHITE}
                                 text="In May 2026, that quiet unity filled Minsk. Nearly 700 churches took part in the Festival of Hope with Franklin Graham, opening the door for tens of thousands to hear the gospel."
                              />
                           </div>
                           <div className={styles.storySteps}>
                              <div className={styles.storyStep}>
                                 <span className={styles.storyStepLabel}>Before the festival</span>
                                 <P
                                    color={WHITE}
                                    text="We helped train local pastors so churches across denominations could prepare together."
                                 />
                              </div>
                              <div className={styles.storyStep}>
                                 <span className={styles.storyStepLabel}>After the festival</span>
                                 <P
                                    color={WHITE}
                                    text="We supplied Bibles and follow-up books to help new believers take their next steps in faith."
                                 />
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className={styles.statsVertical}>
                        {stats.map((stat) => (
                           <div className={styles.stat} key={stat.number}>
                              <span className={styles.statLead}>
                                 <P color={WHITE} text={stat.lead} />
                              </span>
                              <BarNText
                                 percentText={stat.number}
                                 description={stat.text}
                                 color={LIGHT_BLUE}
                                 colorText={WHITE}
                              />
                           </div>
                        ))}
                     </div>
                  </div>
               </section>

               <section className={styles.section}>
                  <div className={`${styles.sectionHeader} ${styles.centered}`}>
                     <H2 text="What your year-end gift does" color={WHITE} style={{ textAlign: 'center' }} />
                     <div className={styles.sectionIntro}>
                        <P
                           color={WHITE}
                           textAlign="center"
                           text="Every year-end donation equips local believers in Belarus with Scripture, children’s care, and permanent church homes."
                        />
                     </div>
                  </div>

                  <div className={styles.gifts}>
                     {gifts.map((gift) => (
                        <div className={styles.gift} key={gift.title}>
                           <img src={gift.image} alt={gift.alt} loading="lazy" />
                           <H3 text={gift.title} color={WHITE} />
                           <P color={WHITE} text={gift.text} />
                        </div>
                     ))}
                  </div>

                  <div className={`${styles.text} ${styles.centered} ${styles.churchIntro}`}>
                     <TITLE text="Building local churches" color={LIGHT_BLUE} />
                     <H3 text="$100,000 to $200,000" color={WHITE} />
                     <P
                        color={WHITE}
                        textAlign="center"
                        text="builds a church in Belarus. Local believers raise 40% of the cost, and we fund the other 60%. Five church buildings are currently under way."
                     />
                  </div>

                  <div className={styles.photos}>
                     <figure>
                        <img
                           src="/img/giving-tuesday/church-january.jpg"
                           alt="A two-storey brick church building under construction in Belarus in January"
                           loading="lazy"
                        />
                        <figcaption className={styles.photoCaptionWrap}>
                           <TITLE text="January" color={WHITE} />
                           <span className={styles.photoCaption}>Two-storey brick structure going up</span>
                        </figcaption>
                     </figure>
                     <figure>
                        <img
                           src="/img/giving-tuesday/church-today.jpg"
                           alt="The Belarus church building today with white exterior walls and windows installed"
                           loading="lazy"
                        />
                        <figcaption className={styles.photoCaptionWrap}>
                           <TITLE text="Today" color={WHITE} />
                           <span className={styles.photoCaption}>White walls and windows now in place</span>
                        </figcaption>
                     </figure>
                  </div>
                  {CHURCH_CAPTION ? (
                     <div className={`${styles.text} ${styles.centered}`}>
                        <P color={WHITE} textAlign="center" text={CHURCH_CAPTION} />
                     </div>
                  ) : null}
               </section>

               <section className={styles.section}>
                  <div className={`${styles.storyWithStats} ${styles.storyWithDensity}`}>
                     <div className={styles.storyLeft}>
                        <div className={styles.densityHeading}>
                           <TITLE text="Looking ahead to 2027" color={LIGHT_BLUE} />
                           <H2 text="New believers need a church" color={WHITE} style={{ textAlign: 'left' }} />
                        </div>
                        <div className={`${styles.text} ${styles.densityCopy}`}>
                           <div className={styles.densityLead}>
                              <P
                                 color={WHITE}
                                 text="Belarus has about one church for every 12,000 people, while the United States has one for every 1,000."
                              />
                           </div>
                           <div className={styles.densityBody}>
                              <P
                                 color={WHITE}
                                 text="An outreach event can introduce someone to Christ, but a local church is where they grow. That is our focus in 2027: building churches, supplying Bibles, and caring for children alongside local believers."
                              />
                           </div>
                        </div>
                     </div>

                     <div className={styles.densityCard}>
                        <TITLE text="One church for every" color={WHITE} />
                        <div className={styles.densityPair}>
                           <div className={styles.densityItem}>
                              <span className={`${styles.densityCountry} ${styles.densityCountryUs}`}>
                                 United States
                              </span>
                              <div className={styles.blocksSlot} aria-hidden="true">
                                 <div className={`${styles.blocks} ${styles.blocksSingle}`}>
                                    <span className={styles.blockChurch}>
                                       <i />
                                    </span>
                                 </div>
                              </div>
                              <div className={styles.densityMetric}>
                                 <span className={styles.densityValue}>1,000</span>
                                 <span className={styles.densityUnit}>people</span>
                              </div>
                           </div>

                           <div className={styles.densityItem}>
                              <span className={`${styles.densityCountry} ${styles.densityCountryBelarus}`}>
                                 Belarus
                              </span>
                              <div className={styles.blocksSlot} aria-hidden="true">
                                 <div className={styles.blocks}>
                                    {Array.from({ length: 12 }, (_, index) => (
                                       <span key={index} className={index === 5 ? styles.blockChurch : undefined}>
                                          {index === 5 ? <i /> : null}
                                       </span>
                                    ))}
                                 </div>
                              </div>
                              <div className={styles.densityMetric}>
                                 <span className={styles.densityValue}>12,000</span>
                                 <span className={styles.densityUnit}>people</span>
                              </div>
                           </div>
                        </div>

                        <div className={styles.densityLegend}>
                           <span className={styles.legendItem}>
                              <span className={styles.legendBlock} aria-hidden="true" />
                              1 square = 1,000 people
                           </span>
                           <span className={styles.legendItem}>
                              <span className={styles.legendDot} aria-hidden="true" />
                              1 dot = 1 church
                           </span>
                        </div>
                     </div>
                  </div>
                  
               </section>
               <section className={styles.section}>
                  <div className={`${styles.sectionHeader} ${styles.centered}`}>
                    
                     <H2 text={`Our year-end giving goal: ${dollars(GOAL_DOLLARS)}`} color={WHITE} style={{ textAlign: 'center' }} />
                  </div>

                                {percentRaised === null ? null : (
                     <div className={styles.goalBars}>
                        <div className={styles.goalBarWrap}>
                           <TwoProgressOfHundred percentRaised={percentRaised} color1={LIGHT_BLUE} color2={WHITE} />
                        </div>
                        <div className={styles.goalNumbers}>
                           <BarNText
                              percentText={`${percentRaised}%`}
                              description={`${dollars(RAISED_DOLLARS)} Raised`}
                              color={LIGHT_BLUE}
                              colorText={WHITE}
                           />
                           <BarNText
                              percentText={`${Number((100 - percentRaised).toFixed(1))}%`}
                              description={`${dollars(GOAL_DOLLARS - RAISED_DOLLARS)} Needed`}
                              color={WHITE}
                              opacity={0.4}
                              colorText={WHITE}
                           />
                        </div>
                     </div>
                  )}

                  <div className={styles.text}>
                     <P
                        color={WHITE}
                        text="This is our year-end giving goal through December 31. Every gift made before midnight counts for 2026 and launches these churches and ministries into 2027."
                     />
                     <blockquote className={styles.founderQuote}>
                        <P
                           color ={WHITE}
                           text="Jesus prayed that His followers would be one, “so that the world may believe” (John 17:21). In Belarus we are watching that prayer answered. Thank you for being part of it."
                        />
                        <footer className={styles.founderAuthor}>
                           <H5 text="Andrew Ryzhkov, Founder" color={WHITE} />
                        </footer>
                     </blockquote>
                  </div>

                  <div className={styles.faqSection}>
                     <H3 text="Frequently asked questions" color={WHITE} />
                     <div className={styles.faqList}>
                        {faqItems.map((item) => (
                           <details className={styles.faqItem} key={item.question}>
                              <summary style={{ height: '60px' }}>
                                 <H5 text={item.question} />
                               </summary>
                              <P
                                 color={WHITE}
                                 text={item.answer}                              />
                           </details>
                        ))}
                     </div>
                  </div>
               </section>
               
               <section id="give" className={styles.section}>
                  <div className={`${styles.sectionHeader} ${styles.centered}`}>
                     <TITLE text="Give before December 31" color={LIGHT_BLUE} />
                     <H2 text="Make your year-end gift" color={WHITE} style={{ textAlign: 'center' }} />
                  </div>

                  <GiveForm
                     giftAmounts={variant === 'A' ? GIFT_AMOUNTS : GIFT_AMOUNTS_LOW}
                     yearEndGiftVariant={variant}
                     storageKey={variant ? yearEndGiftFormKey(variant) : undefined}
                     givingNameEvent="My Year-End Gift"
                  />
               </section>
            </div>

            <div className={styles.footerPhotoBand}>
               <div className={styles.bottom}>
                  <Image
                     src="/img/giving-tuesday/reading-bottom.webp"
                     alt="A young man in Belarus reading a Bible storybook outdoors under a blue sky"
                     width={2000}
                     height={1260}
                     sizes="(max-width: 863px) 863px, 100vw"
                     quality={85}
                  />
               </div>

               <div className={styles.footerContent}>
                  <div className={styles.givingMeta}>
                     <div className={styles.givingMetaItem}>
                        <TITLE text="Give by check" color={WHITE} />
                        <P
                           color={WHITE}
                           textAlign="center"
                           text="Prefer to give by check? Make it payable to Byelorussian Mission, Inc., postmarked by December 31, and mail it to:"
                        />
                        <address className={styles.givingAddress}>
                           <P color={WHITE} textAlign="center" text="3395 Chamblee Gap Road, Cumming, GA 30040" />
                        </address>
                     </div>

                     <div className={styles.givingMetaItem}>
                        <TITLE text="Tax & financial accountability" color={WHITE} />
                        <P
                           color={WHITE}
                           textAlign="center"
                           text="Byelorussian Mission, Inc. is a US 501(c)(3), accredited since 2019 by the Evangelical Council for Financial Accountability. All year-end gifts are tax-deductible to the extent allowed by law. Our Form 990s are public."
                        />
                        {QUESTIONS_CONTACT ? (
                           <p className={styles.givingContact}>
                              Questions? Call {QUESTIONS_CONTACT.name} at{' '}
                              <a className={styles.contactLink} href={`tel:${QUESTIONS_CONTACT.phone}`}>
                                 {QUESTIONS_CONTACT.phone}
                              </a>
                              .
                           </p>
                        ) : null}
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </>
   );
}
