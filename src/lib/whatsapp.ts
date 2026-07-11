import { siteInfo } from "../data/site";
import { formatPrice, type ServiceItem } from "../data/services";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceMessage(categoryName: string, item: ServiceItem): string {
  const price = `${item.priceFrom ? "a partir de " : ""}${formatPrice(item.price)}`;
  return `Olá! Quero agendar o serviço "${item.name}" (${categoryName}, ${price}). Pode me ajudar?`;
}
