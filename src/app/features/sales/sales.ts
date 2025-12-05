// import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
// import { NgApexchartsModule } from 'ng-apexcharts';
// import { CommonModule } from '@angular/common';

// import {
//   ApexAxisChartSeries,
//   ApexChart,
//   ApexXAxis,
//   ApexTitleSubtitle
// } from 'ng-apexcharts';

// import { SalesService } from '../../core/sales/sales-service';

// export type ChartOptions = {
//   series: ApexAxisChartSeries;
//   chart: ApexChart;
//   xaxis: ApexXAxis;
//   title: ApexTitleSubtitle;
// };

// @Component({
//   selector: 'app-sales-graph',
//   standalone: true,
//   imports: [CommonModule, NgApexchartsModule],
//   templateUrl: './sales.html',
//   styleUrls: ['./sales.css']
// })
// export class SalesComponent implements OnInit {

//   chartOptions!: ChartOptions;
//   loading = true;

//   constructor(
//     private salesService: SalesService,
//     private cdr: ChangeDetectorRef
//   ) {}

//   ngOnInit(): void {

//     this.salesService.getSales(1, 1, 1).subscribe(sales => {

//       console.log("Sales from API:", sales);

//       const s = sales[0];

//       // Create NEW object (important for ApexCharts)
//       this.chartOptions = {
//         series: [
//           {
//             name: 'Sales Metrics',
//             data: [
//               s.totalSale,
//               s.totaltickets,
//               s.totaletickets,
//               s.totalstickets,
//               s.totalccsttickets,
//               s.totalTodtickets
//             ]
//           }
//         ],
//         chart: {
//           type: 'bar',
//           height: 350
//         },
//         xaxis: {
//           categories: [
//             'Total Sale',
//             'Tickets',
//             'E-Tickets',
//             'S-Tickets',
//             'CCST Tickets',
//             'TOD Tickets'
//           ]
//         },
//         title: {
//           text: 'Sales Overview'
//         }
//       };

//       this.loading = false;

//       // Force Angular to refresh view
//       this.cdr.detectChanges();
//     });
//   }
// }
import { Component, OnInit } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { CommonModule } from '@angular/common';

import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexTitleSubtitle
} from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
};

@Component({
  selector: 'app-sales-graph',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './sales.html',
  styleUrls: ['./sales.css']
})
export class SalesComponent implements OnInit {

  chartOptions!: ChartOptions;
  loading = true;

  constructor() {}

  ngOnInit(): void {

    // ⭐ STUB DATA (no API call)
    const s1 = {
      totalSale: 5000,
      totaltickets: 200,
      totaletickets: 50,
      totalstickets: 50,
      totalccsttickets: 50,
      totalTodtickets: 50
    };

    // ⭐ Prepare chart using stub data
    this.chartOptions = {
      series: [
        {
          name: 'Sales Metrics',
          data: [
            s1.totalSale,
            s1.totaltickets,
            s1.totaletickets,
            s1.totalstickets,
            s1.totalccsttickets,
            s1.totalTodtickets
          ]
        }
      ],
      chart: {
        type: 'bar',
        height: 350
      },
      xaxis: {
        categories: [
          'Total Sale',
          'Tickets',
          'E-Tickets',
          'S-Tickets',
          'CCST Tickets',
          'TOD Tickets'
        ]
      },
      title: {
        text: 'Sales Overview'
      }
    };

    this.loading = false;
  }
}
