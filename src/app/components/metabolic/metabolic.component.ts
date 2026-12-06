import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoaderComponent } from '../../helpers/loader/loader.component';
import { environment } from '../../environments/environment';
import { HealthStateService } from '../../services/health-state.service';

@Component({
  selector: 'app-metabolic',
  standalone: true,
  templateUrl: './metabolic.component.html',
  styleUrls: ['./metabolic.component.css'],
  imports: [CommonModule, FormsModule, LoaderComponent]
})
export class MetabolicComponent {

  constructor(private http: HttpClient, private router: Router, private healthStateService: HealthStateService) {}

  private baseUrl = environment.apiUrl;

  loading = false;

  form: any = {
    age: null,
    gender: 'male',
    height: null,
    weight: null,
    activityLevel: 'moderate',
    goal: 'recomposition'
  };

  result: any = null;

  ngOnInit() {
  const saved = this.healthStateService.getMetabolic();

  if (saved) {
    this.result = saved;
  }
}

  analyze() {

    if (!this.isValid()) {
      alert('Please complete all fields.');
      return;
    }

    this.loading = true;
    this.result = null;

    this.http.post<any>(`${this.baseUrl}/health/metabolic-analysis`, this.form)
      .subscribe({
        next: (res) => {
          this.result = res;
          this.healthStateService.setMetabolic(this.result);
          this.loading = false;
        },
        error: () => {
          alert('Analysis failed.');
          this.loading = false;
        }
      });
  }

  private isValid(): boolean {
    return Object.values(this.form).every(v => v !== null && v !== '');
  }

  gotoHome() {
    this.router.navigate(['/']);
  }

    resetAnalysis() {
    localStorage.removeItem('metabolic_result');
    this.result = null;
    this.form = {
      age: null,
      gender: 'male',
      height: null,
      weight: null,
      activityLevel: 'moderate',
      goal: 'recomposition'
    };
    this.healthStateService.setMetabolic(null);
  }
}
