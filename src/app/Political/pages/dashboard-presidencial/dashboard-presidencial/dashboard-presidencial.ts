import { Component } from '@angular/core';
import { NgApexchartsModule, ApexOptions } from 'ng-apexcharts';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard-presidencial',
  standalone: true,
  imports: [NgApexchartsModule, FormsModule],
  templateUrl: './dashboard-presidencial.html',
  styleUrl: './dashboard-presidencial.scss'
})
export class DashboardPresidencial {
  resumenCards = [
    { title: 'Progreso Campaña', value: '78%', subtitle: 'Meta de votos alcanzada', icon: 'icon-trending-up', color: 'bg-success' },
    { title: 'Intención de Voto', value: '54%', subtitle: 'Última predicción IA', icon: 'icon-bar-chart-2', color: 'bg-primary' },
    { title: 'Sentimiento Positivo', value: '68%', subtitle: 'Redes Sociales', icon: 'icon-smile', color: 'bg-info' },
    { title: 'Riesgo Detectado', value: '2', subtitle: 'Alertas activas', icon: 'icon-alert-triangle', color: 'bg-danger' }
  ];

  alertas = [
    { title: 'Riesgo en Provincia X', desc: 'Disminución de intención de voto detectada.', icon: 'icon-alert-circle', type: 'alert-danger' },
    { title: 'Oportunidad en Sector Y', desc: 'Aumento de sentimiento positivo.', icon: 'icon-thumbs-up', type: 'alert-success' },
    { title: 'Anomalía en Redes', desc: 'Pico de menciones negativas.', icon: 'icon-activity', type: 'alert-warning' }
  ];

  votoChart: ApexOptions = {
    series: [{ name: 'Intención de Voto', data: [45, 48, 50, 52, 54, 53, 54] }],
    chart: { type: 'line', height: 250, toolbar: { show: false } },
    xaxis: { categories: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct'] },
    colors: ['#1abc9c'],
    dataLabels: { enabled: true },
    stroke: { curve: 'smooth', width: 3 },
    tooltip: { enabled: true }
  };

  radarChart: ApexOptions = {
    series: [{ name: 'Nivel', data: [80, 65, 90, 70, 60] }],
    chart: { type: 'radar', height: 250 },
    labels: ['Voto Fiel', 'Indecisos', 'Oportunidad', 'Riesgo', 'Competencia'],
    plotOptions: { radar: { size: 110 } },
    colors: ['#4a90e2']
  };

  provinciasChart: ApexOptions = {
    series: [{ name: 'Impacto', data: [120, 98, 85, 70, 60] }],
    chart: { type: 'bar', height: 250 },
    xaxis: { categories: ['Santo Domingo', 'Santiago', 'La Vega', 'San Cristóbal', 'Puerto Plata'] },
    colors: ['#fd746c'],
    dataLabels: { enabled: true },
    plotOptions: { bar: { borderRadius: 6, columnWidth: '40%' } }
  };

  escenariosChart: ApexOptions = {
    series: [
      { name: 'Escenario Base', data: [45, 48, 50, 52, 54, 53, 54] },
      { name: 'Optimista', data: [46, 50, 53, 56, 59, 60, 62] },
      { name: 'Pesimista', data: [44, 46, 47, 48, 49, 48, 47] }
    ],
    chart: { type: 'line', height: 250, toolbar: { show: false } },
    xaxis: { categories: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct'] },
    colors: ['#1abc9c', '#43b97f', '#e74c3c'],
    stroke: { curve: 'smooth', width: 3 },
    fill: { type: 'gradient', gradient: { shade: 'light', type: 'vertical', shadeIntensity: 0.5, gradientToColors: undefined, inverseColors: true, opacityFrom: 0.5, opacityTo: 0.1, stops: [0, 100] } },
    tooltip: { enabled: true }
  };

  simPublic = 5;
  simuladorChart: ApexOptions = {
    series: [{ name: 'Intención de Voto', data: [45, 48, 50, 52, 54, 53, 54] }],
    chart: { type: 'line', height: 220, toolbar: { show: false } },
    xaxis: { categories: ['Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct'] },
    colors: ['#4a90e2'],
    stroke: { curve: 'smooth', width: 3 },
    tooltip: { enabled: true }
  };
  actualizarSimulador() {
    // Simula el impacto de la inversión en la intención de voto
    const base = [45, 48, 50, 52, 54, 53, 54];
    const factor = 1 + (this.simPublic - 5) * 0.025;
    this.simuladorChart = {
      ...this.simuladorChart,
      series: [{ name: 'Intención de Voto', data: base.map(v => Math.round(v * factor)) }]
    };
  }

  provinciasIA = ['Santo Domingo', 'Santiago', 'La Vega', 'San Cristóbal', 'Puerto Plata', 'Duarte', 'La Romana', 'San Pedro', 'Azua', 'Barahona'];
  provinciaPregunta = this.provinciasIA[0];
  respuestaIAProvincia = '';
  preguntarIAProvincia() {
    // Simulación de respuesta de IA basada en la provincia seleccionada
    const data = {
      'Santo Domingo': 'La provincia muestra un crecimiento sostenido en intención de voto, con baja anomalía y alta participación.',
      'Santiago': 'Se detectó un pico de menciones negativas, pero la meta de votos fue alcanzada esta semana.',
      'La Vega': 'Tendencia positiva, aunque se recomienda reforzar la presencia en zonas rurales.',
      'San Cristóbal': 'Anomalía detectada: caída temporal en la intención de voto, posible efecto de noticias locales.',
      'Puerto Plata': 'Meta alcanzada y superada, oportunidad para enfocar recursos en otras provincias.',
      'Duarte': 'Estabilidad en los indicadores, sin anomalías recientes.',
      'La Romana': 'Aumento de engagement en redes, pero aún por debajo de la meta.',
      'San Pedro': 'Riesgo de baja participación, IA recomienda acciones de movilización.',
      'Azua': 'Anomalía positiva: incremento inesperado en intención de voto.',
      'Barahona': 'Sin cambios significativos, monitoreo continuo recomendado.'
    };
    this.respuestaIAProvincia = data[this.provinciaPregunta] || 'No hay datos suficientes para esta provincia.';
  }

  provinciasGanadas = [
    { provincia: 'Santo Domingo', dirigente: 'María Fernández' },
    { provincia: 'Puerto Plata', dirigente: 'Carlos Jiménez' },
    { provincia: 'Azua', dirigente: 'Lucía Gómez' },
    { provincia: 'La Vega', dirigente: 'Pedro Castillo' },
    { provincia: 'San Cristóbal', dirigente: 'Ana Torres' },
    { provincia: 'Santiago', dirigente: 'Juan Pérez' }
  ];

  pieChart = {
    series: [42, 32, 26],
    chart: { type: 'pie', height: 220 },
    labels: ['Partido A', 'Partido B', 'Partido C'],
    colors: ['#43b97f', '#3498db', '#fd746c'],
    legend: { show: true, position: 'bottom' },
    dataLabels: { enabled: true }
  };

  bubbleChart = {
    series: [
      { name: 'Provincias', data: [
        { x: 'Santo Domingo', y: 80, z: 40 },
        { x: 'Santiago', y: 60, z: 30 },
        { x: 'La Vega', y: 50, z: 20 },
        { x: 'Puerto Plata', y: 90, z: 50 },
        { x: 'Azua', y: 70, z: 35 }
      ]}
    ],
    chart: { type: 'bubble', height: 220 },
    xaxis: { categories: ['Santo Domingo', 'Santiago', 'La Vega', 'Puerto Plata', 'Azua'] },
    colors: ['#4a90e2'],
    dataLabels: { enabled: false },
    tooltip: { enabled: true }
  };

  barChart = {
    series: [{ name: 'Crecimiento', data: [12, 9, 7, 5, 3] }],
    chart: { type: 'bar', height: 220 },
    xaxis: { categories: ['Puerto Plata', 'Azua', 'Santo Domingo', 'Santiago', 'La Vega'] },
    colors: ['#43b97f'],
    dataLabels: { enabled: true },
    plotOptions: { bar: { borderRadius: 6, columnWidth: '40%' } }
  };

  lineChart = {
    series: [{ name: 'Tendencia', data: [50, 52, 54, 53, 55, 57, 59] }],
    chart: { type: 'line', height: 220, toolbar: { show: false }, animations: { enabled: true, easing: 'linear', dynamicAnimation: { speed: 1000 } } },
    xaxis: { categories: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'] },
    colors: ['#fd746c'],
    stroke: { curve: 'smooth', width: 3 },
    tooltip: { enabled: true }
  };
}
