import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeavyImageComponent } from './heavy-image.component';

describe('HeavyImageComponent', () => {
  let component: HeavyImageComponent;
  let fixture: ComponentFixture<HeavyImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeavyImageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeavyImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
