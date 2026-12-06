import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MetabolicComponent } from './metabolic.component';

describe('MetabolicComponent', () => {
  let component: MetabolicComponent;
  let fixture: ComponentFixture<MetabolicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MetabolicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MetabolicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
