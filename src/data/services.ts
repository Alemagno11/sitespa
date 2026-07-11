export type ServiceItem = {
  name: string;
  price: number;
  priceFrom?: boolean;
  description?: string;
};

export type ServiceCategory = {
  slug: string;
  name: string;
  description: string;
  items: ServiceItem[];
};

// Fonte autoritativa: sneaker-spa-flow/src/lib/servicos.ts (catálogo real usado nas OS)
export const serviceCategories: ServiceCategory[] = [
  {
    slug: "higienizacao",
    name: "Higienização",
    description: "Limpeza completa por nível de cuidado, do dia a dia às peças de grife.",
    items: [
      { name: "Light", price: 49.9 },
      { name: "Inter", price: 69.9 },
      { name: "Premium", price: 89.9 },
      { name: "Deluxe", price: 169.9, description: "Tênis de grife/edições limitadas" },
      { name: "Kids", price: 59.9 },
    ],
  },
  {
    slug: "express",
    name: "Express",
    description: "Mesmos níveis de higienização com entrega em até 2 dias úteis.",
    items: [
      { name: "Light Express", price: 69.9 },
      { name: "Inter Express", price: 89.9 },
      { name: "Premium Express", price: 109.9 },
      { name: "Deluxe Express", price: 189.9, description: "Tênis de grife/edições limitadas" },
      { name: "Kids Express", price: 79.9 },
    ],
  },
  {
    slug: "restauracao",
    name: "Restauração",
    description: "Serviços avulsos para revitalizar, proteger ou personalizar o seu tênis.",
    items: [
      { name: "Impermeabilização", price: 39.9 },
      { name: "Revitalização da Camurça", price: 44.9 },
      { name: "Remoção do Amarelado", price: 44.9, priceFrom: true },
      { name: "Hidratação do Couro", price: 24.9 },
      { name: "Repintura Midsole", price: 54.9 },
      { name: "Repintura Cabedal", price: 69.9, priceFrom: true },
      { name: "Customização (Mudança de Cor)", price: 79.9, priceFrom: true },
    ],
  },
];

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
