import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListCustomers2 } from './list-customers2';

describe('ListCustomers2', () => {
  let component: ListCustomers2;
  let fixture: ComponentFixture<ListCustomers2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListCustomers2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListCustomers2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
