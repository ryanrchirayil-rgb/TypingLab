import { ads } from '../config/ads';
export default function AdSlot({ name }) {
  if (!ads.enabled || !ads.slots[name]) return null;
  return <aside aria-label="Advertisement"><ins className="adsbygoogle" data-ad-client={ads.publisherId} data-ad-slot={ads.slots[name]} /></aside>;
}
