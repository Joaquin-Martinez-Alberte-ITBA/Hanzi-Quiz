interface AdSlotProps {
  position: 'top' | 'bottom' | 'between-questions' | 'results';
  className?: string;
}

/**
 * Slot de publicidad. Vacío a propósito: cuando se integre AdSense (u otra
 * red) solo hay que completar este componente, sin tocar el resto de la app.
 */
export const AdSlot = (_props: AdSlotProps) => {
  // TODO: activar cuando se integre AdSense. Ejemplo:
  // return (
  //   <ins
  //     className={`adsbygoogle block ${_props.className ?? ''}`}
  //     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
  //     data-ad-slot="XXXXXX"
  //     data-ad-format="auto"
  //     data-full-width-responsive="true"
  //   />
  // );
  return null;
};
