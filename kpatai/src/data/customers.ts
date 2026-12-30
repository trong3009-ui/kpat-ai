import type { Customer } from '@/types'

const getImageUrl = (name: string) => {
  return new URL(`../assets/logos/${name}`, import.meta.url).href
}
// Logo đặt trong public/images/customers/
export const customers: Customer[] = [
  { name: 'Michem', logo: getImageUrl('michem.jpg') },
  { name: 'Prime', logo: getImageUrl('nana2.jpg') },
  { name: 'MVA', logo: getImageUrl('mva.jpg') },
  { name: 'Canon', logo: getImageUrl('canon.png') }    
]