import type { Choice } from './types';
import RoseIcon from './components/RoseIcon';
import TulipIcon from './components/TulipIcon';
import LilyIcon from './components/LilyIcon';
import OrchidIcon from './components/OrchidIcon';
import DarkChocolateIcon from './components/DarkChocolateIcon';
import MilkChocolateIcon from './components/MilkChocolateIcon';
import WhiteChocolateIcon from './components/WhiteChocolateIcon';
import NutsChocolateIcon from './components/NutsChocolateIcon';

export const flowerChoices: Choice[] = [
  {
    id: 'rose',
    name: 'Werd 7mer',
    icon: RoseIcon,
    loveLetter: 'Lwerd l7mer, b7al 7obna, dima qwi o 7niiin. Nti hiya werdati.',
  },
  {
    id: 'tulip',
    name: 'Tulip',
    icon: TulipIcon,
    loveLetter: 'Tulip kaychebeh lik, jmil o simple. Nti hiya rbi3 dyal 7yati.',
  },
  {
    id: 'lily',
    name: 'Zanba9',
    icon: LilyIcon,
    loveLetter: 'Zanba9 byed o safi, b7al 9elbek lkbir o 7obna nqi. Kanbghik.',
  },
  {
    id: 'orchid',
    name: 'Orchid',
    icon: OrchidIcon,
    loveLetter: 'Orchid naader o ghali, b7alek تماما a lghzala dyali. Nti jawhara.',
  },
];

export const chocolateChoices: Choice[] = [
  {
    id: 'dark',
    name: 'Chklat K7el',
    icon: DarkChocolateIcon,
    loveLetter: 'Chklat k7el 7lo o f nafs lweqt mr chwiya, b7al l7ob dyalna, fih koulchi o dima bniiin. Kanbghik.',
  },
  {
    id: 'milk',
    name: 'Chklat b L7lib',
    icon: MilkChocolateIcon,
    loveLetter: 'Hada howa chklat l klassiki, 7lo o drayef, b7al lqlb dyalk lkbir. Nti hiya l7lawa dyali.',
  },
  {
    id: 'white',
    name: 'Chklat Byed',
    icon: WhiteChocolateIcon,
    loveLetter: 'Chklat byed special o unique, b7alek a 7obi. Makaynch chi 7ed f 7snek o jamalik.',
  },
  {
    id: 'nuts',
    name: 'Chklat b Loz',
    icon: NutsChocolateIcon,
    loveLetter: 'L mélange bin chklat o loz kayji wa3er, b7alna ana o nti, kan kmlo b3diyatna. Nti hiya ness dyali lakhor.',
  },
];