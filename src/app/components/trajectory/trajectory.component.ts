import { Component } from '@angular/core';
import { HealthStateService } from '../../services/health-state.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { LoaderComponent } from '../../helpers/loader/loader.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trajectory',
  standalone: true,
  imports: [CommonModule, FormsModule, LoaderComponent],
  templateUrl: './trajectory.component.html',
  styleUrls: ['./trajectory.component.css']
})
export class TrajectoryComponent {

  constructor(
    private healthStateService: HealthStateService,
    private http: HttpClient,
    private router: Router
  ) { }

  private baseUrl = environment.apiUrl;

  loading = false;
  result: any = null;

  ngOnInit() {
    const saved = this.healthStateService.getTrajectory();

    if (saved) {
      this.result = saved;
    }
  }

  get combined() {
    return this.healthStateService.getCombinedData();
  }

  get isReady(): boolean {
    return !!(this.combined.lifestyle && this.combined.metabolic);
  }

  generateTrajectory() {

    if (!this.isReady) {
      alert('Please complete Lifestyle and Metabolic analysis first.');
      return;
    }

    this.loading = true;
    this.result = null;

    this.http.post<any>(
      `${this.baseUrl}/health/trajectory-analysis`,
      this.combined
    ).subscribe({
      next: (res) => {
        this.result = res;
        this.healthStateService.setTrajectory(res);
        this.loading = false;
      },
      error: () => {
        alert('Trajectory analysis failed.');
        this.loading = false;
      }
    });
  }

  getStabilityColor(score: number): string {
    if (score >= 75) return '#00f5a0';
    if (score >= 50) return '#ffb347';
    return '#ff4b2b';
  }

  gotoHome() {
    this.router.navigate(['/']);
  }

  resetAnalysis() {
    localStorage.removeItem('trajectory_result');
    this.result = null;
    this.healthStateService.setTrajectory(null);
  }
}
