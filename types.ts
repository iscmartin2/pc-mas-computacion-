
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface ContactFormData {
  nombre: string;
  email: string;
  telefono: string;
  servicio: string;
  mensaje: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
