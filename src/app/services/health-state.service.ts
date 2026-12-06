import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HealthStateService {

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  lifestyleResult: any = null;
  metabolicResult: any = null;
  reportResult: any = null;
  trajectoryResult: any = null;

  setLifestyle(data: any) {
    if (this.isBrowser()) {
      this.lifestyleResult = data;
      localStorage.setItem('lifestyle_result', JSON.stringify(data));
    }
  }
  getLifestyle() {
    if (this.isBrowser()) {
      const stored = localStorage.getItem('lifestyle_result');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  }

  setMetabolic(data: any) {
    if (this.isBrowser()) {
      this.metabolicResult = data;
      localStorage.setItem('metabolic_result', JSON.stringify(data));
    }
  }
  getMetabolic() {
    if (this.isBrowser()) {
      const stored = localStorage.getItem('metabolic_result');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  }

  setReport(data: any) {
    if (this.isBrowser()) {
      this.reportResult = data;
      localStorage.setItem('report_result', JSON.stringify(data));
    }
  }
  getReport() {
    if (this.isBrowser()) {
      const stored = localStorage.getItem('report_result');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  }

  setTrajectory(data: any) {
    if (this.isBrowser()) {
      this.trajectoryResult = data;
      localStorage.setItem('trajectory_result', JSON.stringify(data));
    }
  }
  getTrajectory() {
    if (this.isBrowser()) {
      const stored = localStorage.getItem('trajectory_result');
      return stored ? JSON.parse(stored) : null;
    }
    return null;
  }

  setExecutive(data: any) {
    if (this.isBrowser()) {
      localStorage.setItem('executive_result', JSON.stringify(data));
    }
  }
  getExecutive() {
    if (this.isBrowser()) {
      const data = localStorage.getItem('executive_result');
      return data ? JSON.parse(data) : null;
    }
    return null;
  }

  getEngineStatus() {
    return {
      lifestyle: !!this.lifestyleResult,
      metabolic: !!this.metabolicResult,
      report: !!this.reportResult,
      trajectory: !!this.trajectoryResult
    };
  }

  getCombinedData() {
    return {
      lifestyle: this.lifestyleResult,
      metabolic: this.metabolicResult,
      report: this.reportResult,
      trajectory: this.trajectoryResult
    };
  }
}
