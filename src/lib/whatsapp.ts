import { siteInfo } from "../data/site";
import { formatPrice, type ServiceOffering } from "../data/services";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceMessage(service: ServiceOffering): string {
  return `Olá! Quero agendar o serviço "${service.title}" (${formatPrice(service.price)}). Pode me ajudar?`;
}
