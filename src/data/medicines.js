import { Droplets, FlaskConical, Pill, Sprout } from 'lucide-react'

export const medicineForms = [
  {
    id: 'mother-tinctures',
    name: 'Mother Tinctures',
    tag: 'Base preparation',
    icon: Sprout,
    description:
      'The starting liquid preparation, usually made by soaking plant material in alcohol. Labels often show the symbol Q or Ø.',
  },
  {
    id: 'dilutions',
    name: 'Dilutions',
    tag: 'Potencies',
    icon: Droplets,
    description:
      'Made by repeatedly diluting and shaking (succussing) a base preparation. Labels show a potency such as 6C, 30C or 200C.',
  },
  {
    id: 'biochemic-tissue-salts',
    name: 'Biochemic Tissue Salts',
    tag: 'Mineral-based',
    icon: FlaskConical,
    description:
      'A group of twelve mineral-based preparations introduced by Dr. Wilhelm Schüssler, usually labelled with an X potency such as 6X.',
  },
  {
    id: 'globules-and-tablets',
    name: 'Globules & Tablets',
    tag: 'Dosage form',
    icon: Pill,
    description:
      'Small sugar-based pills medicated with a liquid dilution, offering another way to take a homeopathic preparation.',
  },
]
