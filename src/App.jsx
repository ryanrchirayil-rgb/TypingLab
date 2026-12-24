import { useEffect } from 'react';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import TypingEngine from './features/typing/TypingEngine';

const pageMeta = {
  '/': ['Free Typing Speed Test', 'Take a free online typing speed test. Measure words per minute (WPM), accuracy and typing progress with beginner to advanced passages.'],
  '/practice': ['Typing Practice', 'Practise typing at your own pace with passages for different experience levels. Focus on accuracy, rhythm and consistency.'],
  '/learn': ['Typing Skills Guide', 'Learn how typing speed and accuracy are measured, how to practise, and how to build reliable keyboard habits.'],
  '/about': ['About TypingLab', 'Learn about TypingLab, its free browser-based typing tools, and its approach to privacy and useful practice.'],
  '/privacy': ['Privacy Policy', 'Read how TypingLab handles local typing results, browser storage, advertising and contact information.'],
  '/terms': ['Terms of Use', 'Read the terms for using TypingLab and its browser-based typing practice tools.'],
  '/contact': ['Contact TypingLab', 'Contact the TypingLab team with questions, feedback or reports about the website.']
};

const faqs = [
  ['What does WPM mean?', 'WPM means words per minute. A common typing-test convention treats five characters, including spaces, as one standard word.'],
  ['How does TypingLab calculate WPM?', 'TypingLab counts the characters that match the passage at their current positions, divides that count by five, and then divides by the elapsed time in minutes. The displayed result is rounded to a whole number.'],
  ['How is accuracy calculated?', 'Accuracy is the percentage of typed characters that match the corresponding characters in the passage. It is calculated as correct characters divided by all typed characters, multiplied by 100.'],
  ['Why should I focus on accuracy before speed?', 'Frequent errors interrupt your rhythm and can make typing slower overall. Practising carefully helps build dependable finger movements before you work on increasing speed.'],
  ['Which test duration should I choose?', 'A short test is useful for a quick check. A 60-second test gives you more time to settle into a rhythm, while a longer test can help you observe consistency.'],
  ['Can I use TypingLab on a phone?', 'You can open the site on a phone or tablet, but a physical keyboard is generally more suitable for practising touch typing and measuring keyboard speed.'],
  ['Is my typed text uploaded?', 'The typing test runs in your browser. TypingLab does not send the passage you type to its own application server. Standard website requests may still be processed by the hosting provider and other services used by the page.'],
  ['Can I paste text into the test?', 'Pasting and dropping text into the typing field are blocked so the result reflects text entered through the keyboard.']
];

function Home() {
  return <>
    <section className="intro">
      <p className="eyebrow">Free browser-based typing tool</p>
      <h1>How fast can you type?</h1>
      <p>Use the free TypingLab test to measure your typing speed in words per minute (WPM), check accuracy and practise with passages at different levels. No account is required.</p>
    </section>
    <TypingEngine key="test" />
    <section className="content-section">
      <h2>How to use the typing test</h2>
      <ol><li>Choose a passage level that feels appropriate for you.</li><li>Select a test duration: 15, 30, 60 or 120 seconds.</li><li>Click the typing area and enter the passage as accurately as you can.</li><li>Review your WPM, accuracy and correct and incorrect character counts.</li><li>Repeat with a new passage and compare your results over time.</li></ol>
      <h2>What do WPM and accuracy tell you?</h2>
      <p>Words per minute is a standard way to describe typing speed. In many typing tests, one standard word is counted as five characters, including spaces. Accuracy describes how much of the entered text matches the displayed passage. Looking at both measurements gives a more useful picture than speed alone: a fast result with many errors may not reflect dependable everyday typing.</p>
      <h2>Choose a passage level</h2>
      <p><strong>Beginner</strong> passages use familiar words and straightforward sentences. <strong>Intermediate</strong> passages include longer sentences and more varied vocabulary. <strong>Advanced</strong> passages use punctuation and more complex sentence structures. The Numbers and Punctuation options provide practice with characters that may appear less often in ordinary prose, while Common words focuses on frequently used words.</p>
      <h2>Build a consistent practice habit</h2>
      <p>Start at a comfortable pace and aim to enter each character correctly. Keep your hands relaxed, use a posture that feels comfortable, and take breaks during longer practice sessions. Repeat a short exercise regularly rather than trying to make a large change in one sitting. When your accuracy becomes more consistent, gradually work on maintaining a steady rhythm.</p>
      <h2>Frequently asked questions</h2>
      <div className="faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <h2>Learn more about typing</h2>
      <p>Our <Link to="/learn">typing skills guide</Link> explains the measurements used in typing tests and offers practical ways to practise. You can also use the <Link to="/practice">untimed practice page</Link> to work at your own pace.</p>
    </section>
  </>;
}

function Practice() {
  return <>
    <section className="intro"><p className="eyebrow">Practice mode</p><h1>Typing practice without a timer</h1><p>Work through a passage at your own pace. Practice mode is designed to let you concentrate on entering the text accurately without a countdown.</p></section>
    <TypingEngine key="practice" timed={false} />
    <section className="content-section">
      <h2>How to practise effectively</h2>
      <p>Choose a level that lets you type with attention rather than rushing. Read a few words ahead when possible, keep a steady rhythm, and correct your technique by slowing down when errors become frequent. The goal is controlled, repeatable typing.</p>
      <h2>Using the passage levels</h2>
      <ul><li><strong>Beginner:</strong> familiar words and short sentences.</li><li><strong>Intermediate:</strong> longer sentences and a wider range of vocabulary.</li><li><strong>Advanced:</strong> more complex phrasing and punctuation.</li><li><strong>Numbers:</strong> digits, dates and decimal values.</li><li><strong>Punctuation:</strong> quotation marks and common punctuation marks.</li><li><strong>Common words:</strong> frequent words in short sequences.</li></ul>
      <h2>Why practise without a timer?</h2>
      <p>A timer can be useful for measuring performance, but it can also encourage rushing. Untimed practice gives you room to focus on accuracy, notice difficult letter combinations and develop a comfortable rhythm. When you are ready, return to the <Link to="/">timed typing test</Link> to measure your progress.</p>
    </section>
  </>;
}

function Learn() {
  return <>
    <section className="intro"><p className="eyebrow">Typing skills guide</p><h1>Understand your typing results</h1><p>A typing test is most useful when you understand what its measurements mean and how to use them to guide practice.</p></section>
    <article className="content-section">
      <h2>What is words per minute (WPM)?</h2>
      <p>WPM is a commonly used estimate of typing speed. Since words vary in length, many typing tests use a standard unit of five characters, including spaces, instead of counting literal words. TypingLab uses the number of correctly matched characters, divides by five, and adjusts for the time taken.</p>
      <h2>What is typing accuracy?</h2>
      <p>Accuracy is the proportion of entered characters that match the target passage at the same position. For example, if 95 out of 100 entered characters match, the accuracy is 95%. A high accuracy result indicates that the entered text closely followed the passage, but it does not by itself measure every aspect of typing skill.</p>
      <h2>Gross speed and net speed</h2>
      <p>Typing tests do not all calculate speed in the same way. Some report gross speed based on all characters typed, while others report a net or adjusted score that accounts for errors. TypingLab's WPM uses correctly matched characters, so errors reduce the speed result. Check the method whenever you compare scores from different websites.</p>
      <h2>Practical ways to improve</h2>
      <ul><li>Prioritise correct keystrokes before trying to type faster.</li><li>Practise regularly in short, manageable sessions.</li><li>Use a passage level that challenges you without making every line frustrating.</li><li>Pay attention to punctuation, capital letters and numbers as well as common words.</li><li>Review both WPM and accuracy instead of focusing on one score.</li><li>Take breaks and use a comfortable setup.</li></ul>
      <h2>How often should you take a typing test?</h2>
      <p>You can use a short test periodically to check how your typing is developing. Avoid treating one unusually high or low result as a complete measure of your ability. Passage difficulty, familiarity, keyboard type and concentration can all affect a score. Repeated results over time provide more context.</p>
      <h2>Start practising</h2>
      <p>Try the <Link to="/practice">untimed practice tool</Link> to focus on accuracy, then take the <Link to="/">timed typing test</Link> when you want to measure WPM.</p>
    </article>
  </>;
}

function About() {
  return <article className="content-section"><p className="eyebrow">About the website</p><h1>About TypingLab</h1><p>TypingLab is a free, browser-based typing test and practice website. It is designed to give visitors a straightforward way to practise entering text and review basic measurements such as words per minute and accuracy.</p><h2>What you can do here</h2><ul><li>Take timed typing tests with several duration options.</li><li>Choose passages across different difficulty and character categories.</li><li>Use untimed practice to concentrate on accuracy.</li><li>Review recent results and a locally stored personal best.</li></ul><h2>How the tool works</h2><p>The typing interface compares the characters entered with the passage displayed on the page. The test calculations run in the browser. Recent results and personal-best information are stored in local browser storage on the device you use.</p><h2>Our approach</h2><p>We aim to keep the tool simple, explain how its measurements are calculated, and provide practical information that helps visitors make sense of their results. TypingLab is a practice aid; results are estimates based on the calculation method described in our <Link to="/learn">typing skills guide</Link>.</p><h2>Questions or feedback</h2><p>For questions, corrections or feedback, visit our <Link to="/contact">contact page</Link>.</p></article>;
}

function Privacy() {
  return <article className="content-section"><h1>Privacy Policy</h1><p><strong>Last updated:</strong> December 24, 2026</p><p>This policy explains how TypingLab handles information when you use this website.</p><h2>Typing content and test results</h2><p>The typing test compares the text you enter with the passage in your browser. TypingLab does not send the passage you type to its own application server. Recent results, selected level, test duration and personal-best information may be stored in your browser's local storage so they remain available on that device. Clearing the site's browser data removes locally stored information.</p><h2>Website and hosting data</h2><p>When you visit a website, the hosting provider and infrastructure services may process technical request information such as IP address, browser type, device information and requested pages for delivery, security and operational purposes. TypingLab is hosted using third-party web infrastructure.</p><h2>Cookies, analytics and advertising</h2><p>Third-party services may use cookies or similar technologies where enabled. If analytics or advertising services, including Google AdSense, are introduced, this policy should be updated to describe the services in use, the information they may process, and the choices available to visitors. Advertising is not enabled in the current application configuration.</p><h2>External services</h2><p>The site currently loads web fonts from Google Fonts. Your browser may make requests to that service when loading the page. Third-party services operate under their own privacy terms.</p><h2>Children</h2><p>TypingLab is a general-purpose typing practice website and is not designed to collect personal information from children. Please contact us if you believe personal information has been provided to us inadvertently.</p><h2>Policy changes</h2><p>This policy may be updated when the website's features or third-party services change. The revision date above will be updated when material changes are made.</p><h2>Contact</h2><p>For privacy questions, email <a href="mailto:ryanrchirayil@gmail.com">ryanrchirayil@gmail.com</a>.</p></article>;
}

function Terms() {
  return <article className="content-section"><h1>Terms of Use</h1><p><strong>Last updated:</strong> December 24, 2026</p><p>By accessing TypingLab, you agree to use the website responsibly and in accordance with these terms. If you do not agree, please stop using the website.</p><h2>Purpose of the website</h2><p>TypingLab provides browser-based typing practice and estimates of typing speed and accuracy for general informational and educational use. Results are estimates and should not be treated as official certification or a guarantee of performance in another test or setting.</p><h2>Acceptable use</h2><p>You agree not to misuse the website, interfere with its operation, attempt to gain unauthorised access to its systems, or use it in a way that violates applicable law or the rights of others.</p><h2>Availability and changes</h2><p>We may modify, suspend or discontinue features as the website develops. We aim to keep the service available, but do not guarantee uninterrupted access or that every feature will be error-free on every device or browser.</p><h2>Intellectual property</h2><p>The website's design, code, branding and original written material are protected by applicable intellectual property laws. You may use the typing tools for personal practice. You may not copy or republish substantial parts of the website without permission, except where applicable law allows.</p><h2>Disclaimer</h2><p>The website is provided on an “as is” and “as available” basis. To the extent permitted by law, TypingLab disclaims warranties relating to availability, accuracy, fitness for a particular purpose and uninterrupted operation.</p><h2>Changes to these terms</h2><p>These terms may be revised as the website changes. Continued use after an update means you accept the revised terms.</p><h2>Contact</h2><p>Questions about these terms can be sent to <a href="mailto:ryanrchirayil@gmail.com">ryanrchirayil@gmail.com</a>.</p></article>;
}

function Contact() {
  return <article className="content-section"><h1>Contact TypingLab</h1><p>Have a question, found an issue, or want to share feedback about the typing test? You can contact the website team by email.</p><p><strong>Email:</strong> <a href="mailto:ryanrchirayil@gmail.com">ryanrchirayil@gmail.com</a></p><p>When reporting a technical issue, include the page you were using, your browser and a short description of what happened. Please do not email passwords or other sensitive personal information.</p></article>;
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pageMeta[pathname] || ['Page not found', 'The requested TypingLab page could not be found.'];
    document.title = `${title} | TypingLab`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
    window.scrollTo(0, 0);
  }, [pathname]);
  return <>
    <header><Link to="/" className="logo">TypingLab</Link><nav><NavLink to="/" end>Test</NavLink><NavLink to="/practice">Practice</NavLink><NavLink to="/learn">Learn</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav></header>
    <main><Routes>
      <Route path="/" element={<Home />} /><Route path="/practice" element={<Practice />} /><Route path="/learn" element={<Learn />} /><Route path="/about" element={<About />} /><Route path="/privacy" element={<Privacy />} /><Route path="/terms" element={<Terms />} /><Route path="/contact" element={<Contact />} />
      <Route path="*" element={<article className="content-section"><h1>Page not found</h1><p>The page may have moved or the address may be incorrect.</p><Link to="/">Return to the typing test</Link></article>} />
    </Routes></main>
    <footer><div className="footer-links"><Link to="/">Home</Link><Link to="/practice">Practice</Link><Link to="/learn">Typing guide</Link><Link to="/about">About</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link><Link to="/contact">Contact</Link></div><span>© {new Date().getFullYear()} TypingLab</span></footer>
  </>;
}
