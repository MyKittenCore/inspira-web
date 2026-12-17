import { clinic } from './site';

const DEFAULT_MESSAGE =
  '¡Hola! 😊 Vi su página de internet y me gustaría agendar una cita en Inspira Estudio Dental.\n' +
  'Quisiera saber qué disponibilidad tienen y cuáles son los horarios para una valoración. ✨';

/**
 * Enlace de WhatsApp al número oficial (RN-03). Con `tratamiento` u `odontologo`, el mensaje
 * identifica desde dónde se originó el contacto (US-07).
 */
export function whatsappUrl(
  options: { tratamiento?: string; odontologo?: string; message?: string } = {},
): string {
  let message = options.message ?? DEFAULT_MESSAGE;
  if (!options.message && options.tratamiento) {
    message = `¡Hola! 😊 Vi en su página el tratamiento de ${options.tratamiento} y me gustaría agendar una valoración en Inspira Estudio Dental. ✨`;
  } else if (!options.message && options.odontologo) {
    message = `¡Hola! 😊 Vi en su página el perfil de ${options.odontologo} y me gustaría agendar una cita en Inspira Estudio Dental. ✨`;
  }
  // Se enlaza directo a api.whatsapp.com: la redirección de wa.me cambia los emojis por "�".
  const params = new URLSearchParams({ phone: clinic.whatsapp.number, text: message });
  return `https://api.whatsapp.com/send?${params}`;
}
