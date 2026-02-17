
import { ServiceItem } from './types';

export const BUSINESS_INFO = {
  name: "PC MAS COMPUTACION",
  address: "RIEL 409 COL. BENJAMIN MENDEZ DURANGO, DGO.",
  email: "iscmartin2@gmail.com",
  phone: "6182133448",
  whatsapp: "526182133448",
  whatsappUrl: "https://wa.me/526182133448?text=Hola!%20Necesito%20informes%20sobre%20sus%20servicios"
};

export const SERVICES: ServiceItem[] = [
  {
    id: "rep-pc",
    title: "REPARACIÓN DE COMPUTADORAS Y LAPTOPS",
    description: "Diagnóstico y reparación profesional de equipos de todas las marcas.",
    icon: "fa-laptop-code",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "rep-imp",
    title: "REPARACIÓN DE IMPRESORAS",
    description: "Mantenimiento y reparación de impresoras láser, tinta y multifuncionales.",
    icon: "fa-print",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "rep-cel",
    title: "REPARACIÓN DE CELULARES",
    description: "Cambio de pantallas, baterías, software y más para todas las gamas.",
    icon: "fa-mobile-screen-button",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "inst-cam",
    title: "CÁMARAS DE VIDEOVIGILANCIA",
    description: "Sistemas de seguridad analógicos y IP para tu hogar o negocio.",
    icon: "fa-video",
    image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "rep-tab",
    title: "REPARACIÓN DE TABLETS",
    description: "Reparación de pantallas, puertos de carga y fallas electrónicas.",
    icon: "fa-tablet-screen-button",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "vent-acc",
    title: "VENTA DE ACCESORIOS",
    description: "Teclados, mouse, fundas, cables y todo tipo de periféricos.",
    icon: "fa-headphones",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "vent-ton",
    title: "VENTA DE TONERS",
    description: "Cartuchos originales y compatibles para todas las marcas.",
    icon: "fa-droplet",
    image: "https://images.unsplash.com/photo-1574285013029-29296a71930e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "inst-red",
    title: "REDES INFORMÁTICAS",
    description: "Diseño e instalación de redes cableadas e inalámbricas de alto rendimiento.",
    icon: "fa-network-wired",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "rep-pan",
    title: "REPARACIÓN DE PANTALLAS LED",
    description: "Reparación especializada de Smart TVs y monitores industriales.",
    icon: "fa-tv",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=500&q=80"
  }
];
