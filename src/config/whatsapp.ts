/**
 * Configuração centralizada do contato via WhatsApp.
 * Para alterar o número de atendimento, edite apenas a constante WHATSAPP_NUMBER
 * usando o formato: 55 + DDD + número (somente dígitos).
 */
export const WHATSAPP_NUMBER = '5569981127899';

export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Gostaria de conhecer os treinamentos de Personal Fight.';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;
