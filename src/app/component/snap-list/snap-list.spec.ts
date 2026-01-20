import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SnapList } from './snap-list';

describe('SnapList', () => {
  let component: SnapList;
  let fixture: ComponentFixture<SnapList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SnapList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SnapList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
