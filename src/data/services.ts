export type ServiceOffering = {
  id: string;
  icon: "brush" | "palette" | "perfume" | "sole";
  title: string;
  shortDescription: string;
  detailDescription: string;
  price: number;
};

// Taxonomia simplificada de marketing para a landing (distinta do catálogo
// operacional real usado nas OS em sneaker-spa-flow/src/lib/servicos.ts).
export const serviceOfferings: ServiceOffering[] = [
  {
    id: "limpeza-essencial",
    icon: "brush",
    title: "LIMPEZA ESSENCIAL",
    shortDescription: "Higienização completa para o uso do dia a dia.",
    detailDescription:
      "Remoção de sujeira, manchas e odores com produtos e escovas específicas para cada material, sem agredir o tênis.",
    price: 80,
  },
  {
    id: "restauracao-cor",
    icon: "palette",
    title: "RESTAURAÇÃO DE COR",
    shortDescription: "Devolve o branco e as cores originais.",
    detailDescription:
      "Tratamento para amarelamento, desbotamento e manchas de cor em solados, entressolas e cabedal.",
    price: 150,
  },
  {
    id: "desodorizacao",
    icon: "perfume",
    title: "DESODORIZAÇÃO",
    shortDescription: "Neutraliza odores de uso intenso.",
    detailDescription:
      "Processo de higienização interna com produtos antibacterianos para eliminar odores na origem, não só mascarar.",
    price: 40,
  },
  {
    id: "reparacao-sola",
    icon: "sole",
    title: "REPARAÇÃO DE SOLA",
    shortDescription: "Conserto e reforço de solados desgastados.",
    detailDescription:
      "Colagem, reforço e repintura de solado para tênis com desgaste, descolamento ou rachaduras.",
    price: 200,
  },
];

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
