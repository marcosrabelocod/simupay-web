import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FazerPedido } from './fazer-pedido';

describe('FazerPedido', () => {
  let component: FazerPedido;
  let fixture: ComponentFixture<FazerPedido>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FazerPedido]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FazerPedido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
