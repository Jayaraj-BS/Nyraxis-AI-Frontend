import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { HealthStateService } from '../../services/health-state.service';
import { environment } from '../../environments/environment';
import Chart from 'chart.js/auto';
import { LoaderComponent } from "../../helpers/loader/loader.component";

@Component({
  selector: 'app-executive',
  standalone: true,
  imports: [CommonModule, LoaderComponent],
  templateUrl: './executive.component.html',
  styleUrls: ['./executive.component.css']
})
export class ExecutiveComponent {

  constructor(
    private http: HttpClient,
    private healthStateService: HealthStateService,
    private router: Router
  ) { }

  private baseUrl = environment.apiUrl;

  loading = false;
  result: any = null;

  ngOnInit() {
    const saved = this.healthStateService.getExecutive();

    if (saved) {
      this.result = saved;
    }
  }

  get combinedData() {
    return this.healthStateService.getCombinedData();
  }

  get isReady(): boolean {
    return !!(
      this.combinedData.lifestyle &&
      this.combinedData.metabolic &&
      this.combinedData.trajectory
    );
  }

  generateExecutiveDashboard() {

    if (!this.isReady) {
      alert('Please complete Lifestyle, Metabolic and Trajectory analysis first.');
      return;
    }

    this.loading = true;

    this.http.post<any>(
      `${this.baseUrl}/health/unified-intelligence`,
      this.combinedData
    ).subscribe({
      next: (res) => {

        this.result = res;
        this.healthStateService.setExecutive(res);
        this.loading = false;

        setTimeout(() => {
          this.renderRadarChart();
        }, 100);

      },
      error: () => {
        alert('Executive intelligence generation failed.');
        this.loading = false;
      }
    });

  }

  renderRadarChart() {

    if (!this.result) return;

    const existingChart = Chart.getChart("healthRadar");
    if (existingChart) {
      existingChart.destroy();
    }

    new Chart("healthRadar", {

      type: 'radar',

      data: {
        labels: [
          'Behavioral',
          'Metabolic',
          'Clinical',
          'Stability'
        ],

        datasets: [{
          label: 'Health Intelligence',
          data: [
            this.result.layers.behavioralRiskScore,
            this.result.layers.metabolicEfficiencyScore,
            this.result.layers.clinicalStabilityScore,
            this.result.layers.stabilityIndex
          ],
          backgroundColor: 'rgba(0,245,160,0.2)',
          borderColor: '#00f5a0',
          borderWidth: 2
        }]
      },

      options: {
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              display: false
            },
            grid: {
              color: 'rgba(255,255,255,0.1)'
            },
            pointLabels: {
              color: '#ffffff'
            }
          }
        }
      }

    });

  }

  gotoHome() {
    this.router.navigate(['/']);
  }

}
