import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexStroke, ApexDataLabels, ApexTitleSubtitle, ApexMarkers, ApexYAxis, ApexGrid, ApexTooltip, ApexLegend, ApexPlotOptions, ApexFill } from 'ng-apexcharts';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ConsultaPadronService } from '../../services/consulta-padron.service';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  title: ApexTitleSubtitle;
  markers: ApexMarkers;
  yaxis: ApexYAxis;
  grid: ApexGrid;
  tooltip: ApexTooltip;
  legend?: ApexLegend;
  plotOptions?: ApexPlotOptions;
  fill?: ApexFill;
};

interface InfoColegioRow {
  sexo: string;
  cantidad?: number | null;
  edad: string;
  milit: number | null;
  puros: number | null;
  multi: number | null;
  partido?: string | null;
  partidoLogo?: string | null;
  noMil?: number | null;
}

interface ResultadoPadron {
  foto: string;
  cedula: string;
  nombres: string;
  apellidos: string;
  rk: string;
  rangoEdad: string;
  partido: string;
  concurrencia: string;
  colegio: string;
  posicion: number;
  recinto: string;
  direccion: string;
  provincia: string;
  municipio: string;
  distrito: string;
  infoColegio: InfoColegioRow[];
  maxMilit: number;
  maxPuros: number;
  maxMulti: number;
  partidoLogo?: string;
  noMil?: number;
}

@Component({
  selector: 'app-consulta-padron',
  templateUrl: './consulta-padron.component.html',
  styleUrls: ['./consulta-padron.component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule, NgApexchartsModule, HttpClientModule],
  providers: [ConsultaPadronService]
})
export class ConsultaPadronComponent {
  cedula = '';
  resultado: ResultadoPadron | null = null;
  chartOptions: Partial<ChartOptions>;
  consultaPadronService: ConsultaPadronService = inject(ConsultaPadronService);

  constructor() {
    // Simulación de concurrencia histórica
    // Cada año: partido o null si no votó
    const concurrenciaData = [
      { year: 2012, partido: 'PLD', color: '#8e24aa' },
      { year: 2016, partido: 'PLD', color: '#8e24aa' },
      { year: 2020, partido: 'PRM', color: '#1976d2' },
      { year: 2024, partido: 'PRM', color: '#1976d2' }
    ];
    this.chartOptions = {
      series: [
        {
          name: 'Concurrencia',
          data: concurrenciaData.map(d => ({
            x: d.year.toString(),
            y: 1,
            fillColor: d.color,
            partido: d.partido,
            label: d.partido[0]
          }))
        }
      ],
      chart: {
        type: 'bar',
        height: 340,
        toolbar: { show: false },
        animations: { enabled: true, speed: 900 },
        sparkline: { enabled: true }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '18%',
          borderRadius: 20,
          distributed: true,
          dataLabels: {
            position: 'top'
          }
        }
      },
      dataLabels: {
        enabled: true,
        formatter: function(val, opts) {
          return opts.w.config.series[opts.seriesIndex].data[opts.dataPointIndex].label;
        },
        offsetY: -18,
        style: {
          fontSize: '1.3rem',
          colors: ['#fff'],
          fontWeight: 700
        }
      },
      xaxis: {
        categories: concurrenciaData.map(d => d.year.toString()),
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { fontSize: '1.1rem', colors: ['#222'] } }
      },
      yaxis: { show: false },
      fill: {
        opacity: 1,
        colors: concurrenciaData.map(d => d.color)
      },
      grid: { show: false },
      tooltip: {
        custom: function({ seriesIndex, dataPointIndex, w }) {
          const partido = w.config.series[seriesIndex].data[dataPointIndex].partido;
          const year = w.config.series[seriesIndex].data[dataPointIndex].x;
          return `<div style='padding:10px 16px; border-radius:12px; background:#fff; box-shadow:0 2px 8px #bbb; font-size:1.1rem;'><b>Año:</b> ${year}<br><b>Partido:</b> ${partido}</div>`;
        }
      },
      legend: { show: false },
      title: { text: 'Historial de concurrencia electoral', align: 'left', style: { fontSize: '18px', color: '#222' } }
    };
  }

  async buscar() {
    const cedulaLimpia = this.cedula.replace(/-/g, '');
    this.resultado = null;
    try {
      const data = await this.consultaPadronService.consultarPorCedula(cedulaLimpia);
      if (data) {
        this.resultado = {
          foto: data.foto,
          cedula: data.cedula,
          nombres: data.nombre_completo || data.NombreCompleto || '',
          apellidos: '',
          rk: '',
          rangoEdad: '',
          partido: '',
          concurrencia: '',
          colegio: data.colegio || '',
          recinto: data.recinto || '',
          direccion: data.direccion || '',
          municipio: data.municipio || '',
          distrito: data.distrito_municipal || '',
          provincia: data.provincia || '',
          infoColegio: [],
          maxMilit: 0,
          maxPuros: 0,
          maxMulti: 0,
          posicion: 0,
        };
      } else {
        alert('Cédula no encontrada.');
      }
    } catch {
      alert('Error consultando el padrón.');
    }
  }

  atras() {
    window.history.back();
  }
}
