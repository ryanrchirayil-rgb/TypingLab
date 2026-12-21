import { useEffect } from 'react';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import TypingEngine from './features/typing/TypingEngine';
import AdSlot from './components/AdSlot';

const titles = { '/': 'Free Typing Speed Test', '/practice': 'Typing Practice', '/about': 'About', '/privacy': 'Privacy Policy', '/contact': 'Contact' };
const faq = [
  ['How is WPM calculated?', 'Correct characters divided by 5, divided by the minutes elapsed.'],
  ['How is accuracy calculated?', 'Correct characters divided by characters typed, times 100.'],
  ['Is my typing uploaded?', 'No. The test runs in your browser and results are saved only on this device.'],
  ['Can I paste text?', 'No. Pasting is blocked so results reflect your typing.']
];
const Home = () => <>
  <h1>How fast can you type?</h1>
  <p>Measure your typing speed and improve your accuracy. The timer starts with your first key.</p>
  <TypingEngine key="test" />
  <AdSlot name="intro" />
  <h2>How it works</h2>
  <ol><li>Choose a level and a duration.</li><li>Type the passage.</li><li>Check your WPM and accuracy.</li></ol>
  <h2>Why use TypingLab</h2>
  <p>It is free, needs no account, and gives live feedback on every character. Six levels cover numbers, punctuation and common words.</p>
  <h2>Questions</h2>
  {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  <h2>Your privacy</h2>
  <p>Your results stay in this browser. <Link to="/privacy">Read the privacy policy</Link>.</p>
</>;

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = (titles[pathname] || 'Page not found') + ' | TypingLab'; window.scrollTo(0, 0); }, [pathname]);
  return <>
    <header><Link to="/" className="logo">TypingLab</Link>
      <nav><NavLink to="/">Test</NavLink><NavLink to="/practice">Practice</NavLink><NavLink to="/about">About</NavLink><NavLink to="/contact">Contact</NavLink></nav></header>
    <main><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/practice" element={<><h1>Practice without a timer</h1><p>Pick a level and focus on accuracy.</p><TypingEngine key="practice" timed={false} /></>} />
      <Route path="/about" element={<><h1>About TypingLab</h1><p>TypingLab is a free typing test and practice tool, made to help people type faster and more accurately. Everything runs in your browser, with no account.</p></>} />
      <Route path="/privacy" element={<><h1>Privacy policy</h1>
        <p>TypingLab saves your results, personal best, duration and level in your browser's local storage. We do not upload what you type. Use Reset history, or clear your browser's site data, to remove it.</p>
        <p>Our host and Google Fonts receive standard request data such as your IP address. Advertising is currently off. This policy will be updated, with cookie choices, before any Google AdSense ads are enabled.</p>
        <p>Contact: <a href="mailto:ryanrchirayil@gmail.com">ryanrchirayil@gmail.com</a></p></>} />
      <Route path="/contact" element={<><h1>Contact</h1><p>Email <a href="mailto:ryanrchirayil@gmail.com">ryanrchirayil@gmail.com</a></p></>} />
      <Route path="*" element={<h1>Page not found. <Link to="/">Go to the test</Link></h1>} />
    </Routes></main>
    <footer><Link to="/">Home</Link><Link to="/about">About</Link><Link to="/privacy">Privacy Policy</Link><Link to="/contact">Contact</Link><span>© {new Date().getFullYear()} TypingLab</span></footer>
  </>;
}
