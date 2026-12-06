import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HealthStateService } from '../../services/health-state.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landingpage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landingpage.component.html',
  styleUrl: './landingpage.component.css'
})
export class LandingpageComponent {

  constructor(private router: Router, private healthStateService: HealthStateService) { }

  engineStatus: any;

  lifestyleDone = false;
  reportDone = false;
  metabolicDone = false;
  trajectoryDone = false;

  ngOnInit() {
    this.engineStatus = this.healthStateService.getEngineStatus();

    this.lifestyleDone = !!this.healthStateService.getLifestyle();
    this.reportDone = !!this.healthStateService.getReport();
    this.metabolicDone = !!this.healthStateService.getMetabolic();
    this.trajectoryDone = !!this.healthStateService.getTrajectory();

  }

  scrollToDemo() {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  }

  gotoLifestyle() {
    this.router.navigate(['/lifestyle']);
  }

  gotoReports() {
    this.router.navigate(['/report']);
  }

  scrollToTools() {
    document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' });
  }

  gotoMetabolic() {
    this.router.navigate(['/metabolic']);
  }

  gotoTrajectory() {
    this.router.navigate(['/trajectory']);
  }

  gotoExecutive() {
    this.router.navigate(['/executive']);
  }
}
