import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listcustomers3 } from './listcustomers3';

describe('Listcustomers3', () => {
  let component: Listcustomers3;
  let fixture: ComponentFixture<Listcustomers3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Listcustomers3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listcustomers3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
