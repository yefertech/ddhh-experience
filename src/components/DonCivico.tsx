import { useState } from 'react';
import { getDonCivico, type DonCivicoId } from '../content/donCivico';
import './DonCivico.css';

type Props = { id: DonCivicoId; variant?: 'photo' | 'vector'; priority?: boolean; className?: string; decorative?: boolean };
const url = (path: string) => import.meta.env.BASE_URL + path;

export function DonCivico(props: Props) {
  return <DonCivicoImage key={props.id + ':' + (props.variant ?? 'photo')} {...props} />;
}

function DonCivicoImage({ id, variant = 'photo', priority = false, className = '', decorative = false }: Props) {
  const asset = getDonCivico(id);
  const [fallback, setFallback] = useState(false);
  const vector = variant === 'vector' && !fallback ? asset.svg : null;
  return (
    <img
      className={'don-civico ' + className}
      data-variant={vector ? 'vector' : 'photo'}
      src={url(vector ?? asset.webp480)}
      srcSet={vector ? undefined : url(asset.webp480) + ' 480w, ' + url(asset.webp800) + ' 800w'}
      sizes={vector ? undefined : '(max-width: 600px) 90vw, 480px'}
      width={480}
      height={480}
      alt={decorative ? '' : 'Don Cívico: ' + asset.title}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={vector ? () => setFallback(true) : undefined}
    />
  );
}
