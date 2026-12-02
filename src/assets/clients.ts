import type { CircularCarouselItem } from '../components/react-bits/CircularCarousel';
import client1 from './clients/AsianJeff 1.52m @realasianjeff.webp';
import client2 from './clients/Broken Crayons 12k @BROKENCRAYONSPod.webp';
import client3 from './clients/DestinysJesus 185k @DestinysJesus.webp';
import client4 from './clients/Fortnite Competitive 422k @FN_Competitive.webp';
import client5 from './clients/Leven2k 22k @NothingButFN.webp';
import client6 from './clients/Lucky Chamu 670k @LuckyChamuu.webp';
import client7 from './clients/Peterbot 1m @PeterbotFN.webp';
import client8 from './clients/Pinq 111k @PinqUK.webp';
import polloAvatar from './clients/Pollo 190k @pollofn1.webp';
import pxlarizedAvatar from './clients/Pxlarized 500k @pxlarized1529.webp';
import client10 from './clients/Queasy 104k @Queasyfn.webp';
import client11 from './clients/Reet 491k @Reetlol.webp';
import client12 from './clients/Repullze 117k @Repullze.webp';

export const polloClient = {
  src: polloAvatar,
  title: 'Pollo',
  subtitle: '190K subscribers',
  href: 'https://www.youtube.com/@pollofn1',
};

export const pxlarizedClient = {
  src: pxlarizedAvatar,
  title: 'Pxlarized',
  subtitle: '500K subscribers',
  href: 'https://www.youtube.com/@pxlarized1529',
};

export const clients: CircularCarouselItem[] = [
  { src: client1, title: 'AsianJeff', subtitle: '1.52M subscribers', href: 'https://www.youtube.com/@realasianjeff' },
  { src: client2, title: 'Broken Crayons', subtitle: '12K subscribers', href: 'https://www.youtube.com/@BROKENCRAYONSPod' },
  { src: client3, title: 'DestinysJesus', subtitle: '185K subscribers', href: 'https://www.youtube.com/@DestinysJesus' },
  { src: client4, title: 'Fortnite Competitive', subtitle: '422K subscribers', href: 'https://www.youtube.com/@FN_Competitive' },
  { src: client5, title: 'Leven2k', subtitle: '22K subscribers', href: 'https://www.youtube.com/@NothingButFN' },
  { src: client6, title: 'Lucky Chamu', subtitle: '670K subscribers', href: 'https://www.youtube.com/@LuckyChamuu' },
  { src: client7, title: 'Peterbot', subtitle: '1M subscribers', href: 'https://www.youtube.com/@PeterbotFN' },
  { src: client8, title: 'Pinq', subtitle: '111K subscribers', href: 'https://www.youtube.com/@PinqUK' },
  polloClient,
  pxlarizedClient,
  { src: client10, title: 'Queasy', subtitle: '104K subscribers', href: 'https://www.youtube.com/@Queasyfn' },
  { src: client11, title: 'Reet', subtitle: '491K subscribers', href: 'https://www.youtube.com/@Reetlol' },
  { src: client12, title: 'Repullze', subtitle: '117K subscribers', href: 'https://www.youtube.com/@Repullze' },
];
