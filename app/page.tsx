import { ArrowLink } from '@/components/ArrowLink';
import { ConsoleWelcome } from '@/components/ConsoleWelcome';
import { InlineLink } from '@/components/InlineLink';

import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <ConsoleWelcome />
      <h1 className={styles.nameIntro}>Bradley Schoeneweis</h1>
      <p className={styles.bioParagraph}>Currently working at <InlineLink colorOverride='#4D1979' href='https://openai.com'>OpenAI</InlineLink> and living in <InlineLink colorOverride='#4D1979' href='https://dashboard.radar.com/demo/maps#11.86/37.7596/-122.4434'>San Francisco, CA</InlineLink>.</p>
      <p className={styles.bioParagraph}>This is my medium for occasional writing and references to things I find interesting.</p>
      <div className={styles.linkSection}>
        <ArrowLink href='https://www.linkedin.com/in/bradley-schoeneweis' isExternalLink>linkedin</ArrowLink>
        <ArrowLink href='https://github.com/bschoeneweis' isExternalLink>github</ArrowLink>
        <ArrowLink href='mailto:bradley.schoeneweis@gmail.com' isExternalLink>contact</ArrowLink>
        <ArrowLink href='/surprise'>surprise</ArrowLink>
      </div>
    </>
  );
}
