import type { Subpage } from '@/types/navigation';

import EncodingAndLineCodes from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/physical/encodingAndLineCodes';
import NegotiationAndDuplex from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/physical/negotiationAndDuplex';
import NoiseAndDistance from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/physical/noiseAndDistance';

const Physical: Subpage = {
  name: 'Layer 1: Physical',
  subpages: [
    EncodingAndLineCodes,
    NegotiationAndDuplex,
    NoiseAndDistance,
  ],
};

export default Physical;