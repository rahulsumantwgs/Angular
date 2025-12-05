import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalesComponent } from './sales';

describe('SalesComponent', () => {

  let component: SalesComponent;
  let fixture: ComponentFixture<SalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesComponent]   // Standalone component imported here
    }).compileComponents();

    fixture = TestBed.createComponent(SalesComponent); // FIXED
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
