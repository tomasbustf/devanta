import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent {
  services = [
    {
      name: 'Sitios web',
      description: 'Presencia digital profesional para negocios que quieren destacar en internet.',
      icon: 'monitor',
      features: [
        'Landing pages',
        'Sitios corporativos',
        'Portafolios profesionales',
        'Diseño adaptable a dispositivos'
      ],
      cta: 'Crear mi sitio web'
    },
    {
      name: 'Tiendas online',
      description: 'Plataformas de comercio electrónico para mostrar productos y gestionar ventas.',
      icon: 'shopping-bag',
      features: [
        'Catálogos digitales',
        'Carrito de compras',
        'Pedidos por WhatsApp',
        'Integración de pagos',
        'Panel de productos e inventario'
      ],
      cta: 'Crear mi tienda'
    },
    {
      name: 'Sistemas web',
      description: 'Herramientas digitales personalizadas para optimizar la gestión de tu negocio.',
      icon: 'layout-dashboard',
      features: [
        'Paneles administrativos',
        'Sistemas de gestión',
        'Dashboards y reportes',
        'Aplicaciones web a medida'
      ],
      cta: 'Desarrollar mi sistema'
    },
    {
      name: 'Automatización',
      description: 'Conectamos herramientas y automatizamos tareas para simplificar procesos.',
      icon: 'workflow',
      features: [
        'Integración de APIs',
        'Automatización de tareas',
        'Integración con WhatsApp',
        'Conexión entre plataformas'
      ],
      cta: 'Automatizar mi negocio'
    }
  ];

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
  }
}
