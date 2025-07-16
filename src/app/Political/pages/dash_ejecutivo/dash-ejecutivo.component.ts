import { Component } from '@angular/core';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-dash-ejecutivo',
  templateUrl: './dash-ejecutivo.component.html',
  styleUrls: ['./dash-ejecutivo.component.scss'],
  standalone: true,
  imports: [NgApexchartsModule]
})
export class DashEjecutivoComponent {
  resumen = [
    { title: 'Electores Hábiles', value: '120,000', icon: 'feather icon-users', color: '#1976d2' },
    { title: 'Votantes Proyectados', value: '87,000', icon: 'feather icon-check-circle', color: '#388e3c' },
    { title: 'Participación Esperada', value: '72%', icon: 'feather icon-trending-up', color: '#ffc107' },
    { title: 'Abstención Estimada', value: '28%', icon: 'feather icon-x-circle', color: '#e53935' },
    { title: 'Militantes Activos', value: '45,000', icon: 'feather icon-users', color: '#00bcd4' },
    { title: 'Afiliaciones Nuevas', value: '5,200', icon: 'feather icon-user-plus', color: '#757575' }
  ];

  iaPrediccion = {
    partido: 'PRM',
    porcentaje: 58,
    descripcion: 'Análisis basado en comportamiento histórico, filtros aplicados y proyecciones de participación.'
  };

  iaConfianza = 85;

  iaAnalisis = 'IA dice: Basado en los niveles actuales de participación, afiliación y tendencia histórica, el PRM tiene una alta probabilidad de mantener su liderazgo, especialmente en las provincias con mayor densidad de electores activos.';

  // Pie chart - Proyección por Partido
  proyeccionPartidoChart: Partial<ApexOptions> = {
    chart: { type: 'pie', height: 300 },
    labels: ['PRM', 'PLD', 'FP', 'PRSC'],
    series: [55, 20, 15, 10],
    colors: ['#2196f3', '#9c27b0', '#4caf50', '#e53935'], // FP verde, PRSC rojo
    legend: { show: true, position: 'bottom', horizontalAlign: 'center' },
    dataLabels: { enabled: true }
  };

  // Line chart - Tendencia Histórica de Participación
  tendenciaChart: Partial<ApexOptions> = {
    chart: { type: 'line', height: 300 },
    series: [{ name: 'Participación', data: [72, 70, 68, 67, 63, 66] }],
    xaxis: { categories: ['2004', '2008', '2012', '2016', '2020', '2024'] },
    colors: ['#e53935'],
    dataLabels: { enabled: false },
    stroke: { curve: 'straight', width: 3 },
    fill: { type: 'solid', opacity: 0.2 },
    legend: { show: true, position: 'bottom' }
  };

  // Radar chart - Crecimiento por Partido
  radarChart: Partial<ApexOptions> = {
    chart: { type: 'radar', height: 300 },
    series: [
      { name: '2020', data: [60, 40, 30, 20, 50] },
      { name: '2024', data: [70, 50, 40, 30, 60] }
    ],
    labels: ['PRM', 'PLD', 'FP', 'PRSC', 'PLD'],
    colors: ['#2196f3', '#4caf50'],
    legend: { show: true, position: 'bottom' }
  };

  // Scatter chart - Nivel de Participación por Provincia
  participacionProvinciaChart: Partial<ApexOptions> = {
    chart: { type: 'scatter', height: 300 },
    series: [
      {
        name: 'Participación',
        data: [
          [1, 80], [2, 62], [3, 75], [4, 58], [5, 69], [6, 48], [7, 61], [8, 44], [9, 43], [10, 42],
          [11, 50], [12, 49], [13, 45], [14, 60], [15, 64], [16, 58], [17, 71], [18, 66], [19, 67], [20, 72],
          [21, 63], [22, 61], [23, 55], [24, 53], [25, 70]
        ]
      }
    ],
    xaxis: {
      categories: [
        'Puerto Plata', 'Santiago', 'La Vega', 'San Cristóbal', 'Duarte', 'La Romana', 'San Juan', 'Azua',
        'Monte Cristi', 'Elías Piña', 'Independencia', 'Pedernales', 'Santo Domingo', 'Espaillat', 'Monseñor Nouel',
        'Hato Mayor', 'San Pedro de Macorís', 'María Trinidad Sánchez', 'La Altagracia', 'Samaná',
        'Hermanas Mirabal', 'Dajabón', 'Peravia', 'Santiago Rodríguez', 'Monte Plata'
      ],
      title: { text: 'Provincias' }
    },
    yaxis: { title: { text: '% de Participación' }, min: 40, max: 100 },
    colors: ['#00bcd4'],
    legend: { show: false }
  };

  barrasProvincias: Partial<ApexOptions> = {
    chart: { type: 'bar', height: 400 },
    series: [
      {
        name: 'Participación',
        data: [80, 62, 75, 58, 69, 48, 61, 44, 43, 42, 50, 49, 45, 60, 64, 58, 71, 66, 67, 72, 63, 61, 55, 53, 70, 65, 59, 57, 68, 54, 73, 60]
      }
    ],
    xaxis: {
      categories: [
        'Azua', 'Bahoruco', 'Barahona', 'Dajabón', 'Distrito Nacional', 'Duarte', 'Elías Piña', 'El Seibo',
        'Espaillat', 'Hato Mayor', 'Hermanas Mirabal', 'Independencia', 'La Altagracia', 'La Romana', 'La Vega',
        'María Trinidad Sánchez', 'Monseñor Nouel', 'Monte Cristi', 'Monte Plata', 'Pedernales', 'Peravia',
        'Puerto Plata', 'Samaná', 'San Cristóbal', 'San José de Ocoa', 'San Juan', 'San Pedro de Macorís',
        'Sánchez Ramírez', 'Santiago', 'Santiago Rodríguez', 'Santo Domingo', 'Valverde', 'Provincia 32'
      ],
      title: { text: 'Provincias' },
      labels: { rotate: -45, style: { fontSize: '11px' } }
    },
    yaxis: { title: { text: '% de Participación' }, min: 0, max: 100 },
    plotOptions: {
      bar: {
        distributed: true,
        colors: {
          ranges: [
            { from: 80, to: 100, color: '#1976d2' },   // Azul
            { from: 20, to: 29.99, color: '#ffc107' }, // Amarillo
            { from: 0, to: 19.99, color: '#e53935' }   // Rojo
          ]
        }
      }
    },
    legend: { show: false },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return val + '%';
      },
      style: {
        colors: ['#fff']
      }
    }
  };

  provinciasLeyenda = [
    { nombre: 'Santo Domingo', valor: 45, color: '#e91e63' },
    { nombre: 'Santiago', valor: 62, color: '#4caf50' },
    { nombre: 'La Vega', valor: 80, color: '#f44336' },
    { nombre: 'San Cristóbal', valor: 59, color: '#3f51b5' },
    { nombre: 'Puerto Plata', valor: 65, color: '#2196f3' },
    { nombre: 'Duarte', valor: 75, color: '#ffeb3b' },
    { nombre: 'La Romana', valor: 69, color: '#009688' },
    { nombre: 'San Juan', valor: 48, color: '#9c27b0' },
    { nombre: 'Azua', valor: 55, color: '#00bcd4' },
    { nombre: 'Monte Cristi', valor: 60, color: '#8bc34a' },
    { nombre: 'Monseñor Nouel', valor: 64, color: '#cddc39' },
    { nombre: 'Espaillat', valor: 58, color: '#673ab7' },
    { nombre: 'Hato Mayor', valor: 71, color: '#607d8b' },
    { nombre: 'San Pedro de Macorís', valor: 66, color: '#795548' },
    { nombre: 'María Trinidad Sánchez', valor: 67, color: '#ff9800' },
    { nombre: 'La Altagracia', valor: 72, color: '#3f51b5' },
    { nombre: 'Samaná', valor: 63, color: '#00bcd4' },
    { nombre: 'Hermanas Mirabal', valor: 61, color: '#2196f3' },
    { nombre: 'Dajabón', valor: 44, color: '#8bc34a' },
    { nombre: 'Elías Piña', valor: 43, color: '#cddc39' },
    { nombre: 'Independencia', valor: 42, color: '#f44336' },
    { nombre: 'Pedernales', valor: 50, color: '#ffeb3b' },
    { nombre: 'San José de Ocoa', valor: 49, color: '#e91e63' },
    { nombre: 'Santiago Rodríguez', valor: 55, color: '#9c27b0' },
    { nombre: 'Monte Plata', valor: 53, color: '#00bcd4' },
    { nombre: 'Puerto Plata II', valor: 70, color: '#2196f3' }
  ];
}
