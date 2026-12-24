import { create } from 'zustand';
export interface Product  {
    id: string, 
    name: string,
    providers: ProviderPrice[]
}
export interface ProviderPrice {
    id: string,
    provider_id: string, 
    price: number,
}
interface ProvidersStore {
  products: Product[]; // Lista de Product
  addProduct: (product: Product) => void;
  addProviderPrice:(product: Product,providerPrice: ProviderPrice) => void
  setProducts: (products: Product[]) => void;
}


const useProviders = create<ProvidersStore>((set) => ({
    products: [],
    addProduct:() => {{}},
    setProducts: () => {},
    addProviderPrice:()
  
})) 

