import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { OVERTIME_MONTH_DATA,OVERTIME_MONTH_LABELS } from '../../data/data';
Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  ChartDataLabels
);

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss',
})
export class ChartComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    this.renderChart();
  }

  private renderChart(): void {
    new Chart('overtimeChart', {
      type: 'line',
      data: {
        labels: OVERTIME_MONTH_LABELS,
        datasets: [
          {
            label: '法定外時間労働',
            data: OVERTIME_MONTH_DATA,

            /* line */
            borderColor: '#1f6fb2',          // xanh đậm (professional)
            borderWidth: 2,
            tension: 0,

            /* point */
            pointRadius: 0,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: '#1f6fb2',
            pointBorderWidth: 0,
            pointHoverRadius: 6,

            /* area nhẹ */
            fill: true,
            backgroundColor: 'rgba(31, 111, 178, 0.08)',
          },
        ],

      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#333',
              font: {
                size: 20,
                weight: 'bold',
              },
              boxWidth: 0,
              boxHeight: 0,
            },
          },
          datalabels: {
            anchor: 'end',
            align: 'top',
            color: '#333',
            formatter: (value: number) => value,
            font: {
              size: 11,
              weight: 'bold',
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: '#000',
            },
          },
          y: {
            beginAtZero: true,
            max: 45,
            ticks: {
              stepSize: 5,
              color: '#000',
            },
            grid: {
              color: '#000',
            },
            border: {
              display: false,
            },
            title: {
              display: false,
              color: '#000',
              font: {
                size: 12,
                weight: 'bold',
              },
            },
          },
        },
      },

    });
  }
}
