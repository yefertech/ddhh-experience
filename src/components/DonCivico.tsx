import { useState } from 'react';
import { getDonCivico, type DonCivicoId } from '../content/donCivico';
import './DonCivico.css';

type Props = { id: DonCivicoId; variant?: 'photo' | 'vector'; priority?: boolean; className?: string; decorative?: boolean };
const url = (path: string) => import.meta.env.BASE_URL + path;
export function DonCivico(props: Props) {
  return <DonCivicoImage key={props.id + ':' + (props.variant ?? 'vector')} {...props} />;
}
function DonCivicoImage({ id, variant = 'vector', priority = false, className = '', decorative = false }: Props) {
  const asset = getDonCivico(id);
  const [fallback, setFallback] = useState(false);
  const photo = variant === 'photo' && !fallback;
  return <img className={'don-civico ' + className} src={url(photo ? asset.webp480 : asset.svg)} srcSet={photo ? url(asset.webp480) + ' 480w, ' + url(asset.webp800) + ' 800w' : undefined} sizes={photo ? '(max-width: 600px) 90vw, 480px' : undefined} width={360} height={360} alt={decorative ? '' : 'Don Cívico: ' + asset.title} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" onError={photo ? () => setFallback(true) : undefined} />;
}
