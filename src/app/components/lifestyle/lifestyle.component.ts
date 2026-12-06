import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoaderComponent } from '../../helpers/loader/loader.component';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import jsPDF from 'jspdf';
import { HealthStateService } from '../../services/health-state.service';

@Component({
  selector: 'app-lifestyle',
  standalone: true,
  templateUrl: './lifestyle.component.html',
  styleUrls: ['./lifestyle.component.css'],
  imports: [CommonModule, FormsModule, LoaderComponent]
})
export class LifestyleComponent {

  constructor(private http: HttpClient, private router: Router, private healthStateService: HealthStateService) { }

  private baseUrl = environment.apiUrl;

  loading = false;

  form: any = {
    age: null,
    sleep: null,
    steps: null,
    water: null,
    junk: null,
    stress: null,
    exercise: null
  };

  result: any = null;

  animatedRisk = 0;
  animatedProjected = 0;
  animatedOptimized = 0;

  ngOnInit() {
    const saved = this.healthStateService.getLifestyle();

    if (saved) {
      this.result = saved;
      this.animatedRisk = saved.riskScore;
    }
  }

  startCounterAnimation() {

    const animate = (target: number, setter: (val: number) => void) => {
      let current = 0;
      const step = Math.ceil(target / 30);

      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        setter(current);
      }, 20);
    };

    animate(this.result.riskScore, v => this.animatedRisk = v);
    animate(this.result.sixMonthProjection.projectedRiskScore,
      v => this.animatedProjected = v);
    animate(this.result.habitImpactSimulation.optimizedRiskScore,
      v => this.animatedOptimized = v);
  }

  analyze() {

    if (!this.isValid()) {
      alert('Please fill all fields properly.');
      return;
    }

    this.loading = true;
    this.result = null;

    this.http.post<any>(`${this.baseUrl}/health/lifestyle-risk`, this.form)
      .subscribe({
        next: (res) => {

          const riskColor = this.getRiskColor(res.riskLevel);

          this.result = {
            ...res,
            riskColor
          };
          this.healthStateService.setLifestyle(this.result);

          setTimeout(() => this.startCounterAnimation(), 200);

          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          alert('AI analysis failed. Please try again.');
          this.loading = false;
        }
      });
  }

  // -------------------------
  // Risk Helpers
  // -------------------------

  getRiskColor(level: string): string {
    if (!level) return 'orange';
    const normalized = level.toLowerCase();
    if (normalized.includes('high')) return 'red';
    if (normalized.includes('moderate')) return 'orange';
    if (normalized.includes('low')) return 'green';
    return 'orange';
  }

  getRiskWidth(score: number): string {
    return score + '%';
  }

  getRiskBarColor(score: number): string {
    if (score >= 70) return '#ff4b2b';
    if (score >= 40) return '#ffb347';
    return '#00f5a0';
  }

  getTrajectoryPoints(): string {
    if (!this.result) return '';

    const current = this.result.riskScore;
    const projected = this.result.sixMonthProjection.projectedRiskScore;
    const optimized = this.result.habitImpactSimulation.optimizedRiskScore;

    const mapY = (risk: number) => 200 - (risk * 2);

    return `
      0,${mapY(current)}
      150,${mapY(projected)}
      300,${mapY(optimized)}
    `;
  }

  getDeltaImpact(): number {
    if (!this.result) return 0;
    return this.result.sixMonthProjection.projectedRiskScore -
      this.result.habitImpactSimulation.optimizedRiskScore;
  }

  private isValid(): boolean {
    const values = Object.values(this.form);
    return values.every(v => v !== null && v !== undefined && v !== '');
  }

  gotoHome() {
    this.router.navigate(['/']);
  }

  resetAnalysis () {
    localStorage.removeItem('lifestyle_result');
    this.result = null;
    this.form = {
      age: null,
      sleep: null,
      steps: null,
      water: null,
      junk: null,
      stress: null,
      exercise: null
    };
    this.healthStateService.setLifestyle(null);
  }

  // -------------------------
  // PDF EXPORT
  // -------------------------

  exportLifestylePDF() {

    const doc = new jsPDF();
    let y = 20;
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('Lifestyle Risk Intelligence Report', pageWidth / 2, y, { align: 'center' });

    y += 15;

    doc.setFontSize(12);
    doc.text(`Risk Score: ${this.result.riskScore}`, 10, y); y += 8;
    doc.text(`Risk Level: ${this.result.riskLevel}`, 10, y); y += 8;
    doc.text(`Projected Risk (6M): ${this.result.sixMonthProjection.projectedRiskScore}`, 10, y); y += 8;
    doc.text(`Optimized Risk: ${this.result.habitImpactSimulation.optimizedRiskScore}`, 10, y); y += 12;

    doc.setFont('helvetica', 'bold');
    doc.text('Key Risks', 10, y); y += 8;
    doc.setFont('helvetica', 'normal');
    this.result.riskDrivers.forEach((risk: string) => {
      doc.text(`• ${risk}`, 15, y); y += 8;
    });

    doc.setFont('helvetica', 'bold');
    doc.text('Health Implications', 10, y); y += 8;
    doc.setFont('helvetica', 'normal');
    this.result.healthImplications.forEach((risk: string) => {
      doc.text(`• ${risk}`, 15, y); y += 8;
    });

    doc.setFont('helvetica', 'bold');
    doc.text('Recommended Actions', 10, y); y += 8;
    doc.setFont('helvetica', 'normal');
    this.result.recommendedActions.forEach((risk: string) => {
      doc.text(`• ${risk}`, 15, y); y += 8;
    });

    doc.setFont('helvetica', 'bold');
    doc.text('Preventive Strategy', 10, y); y += 8;
    doc.setFont('helvetica', 'normal');
    this.result.preventiveStrategy.forEach((risk: string) => {
      doc.text(`• ${risk}`, 15, y); y += 8;
    });

    doc.setFont('helvetica', 'bold');
    doc.text('Behavior Optimization', 10, y); y += 8;
    doc.setFont('helvetica', 'normal');
    this.result.behaviorOptimization.forEach((risk: string) => {
      doc.text(`• ${risk}`, 15, y); y += 8;
    });

    y += 10;
    doc.setFont('helvetica', 'italic');
    doc.text(this.result.disclaimer, 10, y, { maxWidth: pageWidth - 20 });

    doc.save('Vitorbis_AI_Lifestyle_Report.pdf');
  }
}
