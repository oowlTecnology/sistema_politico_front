import { Component } from '@angular/core';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-callcenter',
  templateUrl: './callcenter.component.html',
  styleUrls: ['./callcenter.component.scss'],
  standalone: true,
  imports: [NgApexchartsModule]
})
export class CallCenterComponent {
  cards = [
    {
      title: 'Agentes Activos',
      value: 12,
      icon: 'feather icon-user',
      color: 'card-green'
    },
    {
      title: 'Llamandas Pendientes',
      value: 45,
      icon: 'feather icon-phone-call',
      color: 'card-blue'
    },
    {
      title: 'Dirigente Incontactable',
      value: '',
      icon: 'feather icon-alert-triangle',
      color: 'card-orange'
    }
  ];

  resumen = [
    { title: 'Agentes Activos', value: 12, icon: 'feather icon-users', color: '#43b97f' },
    { title: 'Llamadas Pendientes', value: 45, icon: 'feather icon-phone-call', color: '#2196f3' },
    { title: 'Dirigente Incontactable', value: 1, icon: 'feather icon-alert-triangle', color: '#ff7043' }
  ];

  alertas = [
    { tipo: 'warning', titulo: 'Zona Baja Activa ción', desc: 'Baja respuesta en zonas 2 y 3' },
    { tipo: 'danger', titulo: '2 dirigentes no responden', desc: '' },
    { tipo: 'info', titulo: 'Ultima llamada hace 2h', desc: '' }
  ];

  barrasEstado: Partial<ApexOptions> = {
    chart: { type: 'bar', height: 220 },
    series: [{ name: 'Llamadas', data: [18, 15, 10, 7] }],
    xaxis: { categories: ['Atendió', 'Reatender', 'Intervención', 'No responde'] },
    colors: ['#43b97f', '#2196f3', '#ffc107', '#ff7043'],
    legend: { show: false },
    dataLabels: { enabled: true }
  };

  liderazgoRadial: Partial<ApexOptions> = {
    chart: { type: 'radialBar', height: 220 },
    series: [65],
    labels: ['Liderazgo'],
    colors: ['#2196f3'],
    plotOptions: {
      radialBar: {
        hollow: { size: '70%' },
        dataLabels: {
          value: { show: true, fontSize: '32px', color: '#222' }
        }
      }
    }
  };

  llamadasEstado: Partial<ApexOptions> = {
    chart: { type: 'bar', height: 180 },
    series: [{ name: 'Llamadas', data: [14, 13, 7, 3] }],
    xaxis: { categories: ['Atendido', 'Atende', 'Intervenciones', 'No responde'] },
    colors: ['#43b97f', '#2196f3', '#ffc107', '#ff7043'],
    legend: { show: false },
    dataLabels: { enabled: true }
  };

  historial = [
    { hora: '10:42 AM', dirigente: 'María Diaz', provincia: 'La Vega', resultado: 'Atendido', observacion: 'Volver a intentar más tarde' },
    { hora: '10:25 AM', dirigente: 'Pedro Ramírez', provincia: 'Santiago', resultado: 'No responde', observacion: 'Volver a llamar más tarde' },
    { hora: '9:55 AM', dirigente: 'Juana Pérez', provincia: 'Santo Domingo', resultado: 'Atendido', observacion: 'Requiere apoyo logístico' }
  ];

  observaciones = [
    { hora: '10:49 AM', observacion: 'Requiere apoyo-logístico' },
    { hora: '9:56 AM', observacion: 'Santo Domingo' }
  ];

  liderazgo = { porcentaje: 65, nombre: 'Pedro Ramirez', provincia: 'Santiago' };
}
