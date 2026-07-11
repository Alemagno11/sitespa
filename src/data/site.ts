export const siteInfo = {
  name: "Sneaker Spa",
  tagline: "Higienização, restauração e cuidado especializado para o seu tênis",
  whatsappNumber: "5511912824057",
  whatsappDisplay: "(11) 91282-4057",
  instagram: {
    handle: "@sneakerspaoficial",
    url: "https://www.instagram.com/sneakerspaoficial",
  },
  facebook: {
    label: "Sneaker SPA",
    url: "https://www.facebook.com/p/Sneaker-SPA-61586525800574",
  },
  address: {
    street: "Av. Henrique Eroles, 1092 - Alto Ipiranga",
    city: "Mogi das Cruzes",
    state: "SP",
    postalCode: "08730-590",
    country: "BR",
    full: "Av. Henrique Eroles, 1092 - Alto Ipiranga, Mogi das Cruzes - SP, 08730-590",
    mapsQuery: "Av. Henrique Eroles, 1092 - Alto Ipiranga, Mogi das Cruzes - SP, 08730-590",
  },
  hours: [
    { day: "Segunda-feira", value: "09:00–19:00", schemaDay: "Monday" },
    { day: "Terça-feira", value: "09:00–19:00", schemaDay: "Tuesday" },
    { day: "Quarta-feira", value: "09:00–19:00", schemaDay: "Wednesday" },
    { day: "Quinta-feira", value: "09:00–19:00", schemaDay: "Thursday" },
    { day: "Sexta-feira", value: "09:00–19:00", schemaDay: "Friday" },
    { day: "Sábado", value: "09:00–13:00", schemaDay: "Saturday" },
    { day: "Domingo", value: "Fechado", schemaDay: null },
  ],
} as const;

export const ctaMessages = {
  header: "Olá! Vim pelo site da Sneaker Spa e quero agendar um serviço.",
  hero: "Olá! Vim pelo site e quero saber mais sobre a limpeza de tênis.",
  gallery: "Olá! Vi o antes/depois no site e quero um resultado assim no meu tênis.",
  contact: "Olá! Gostaria de tirar uma dúvida sobre horários ou localização.",
  footer: "Olá! Vim pelo site da Sneaker Spa e quero agendar um serviço.",
} as const;
