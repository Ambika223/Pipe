import { TestBed } from '@angular/core/testing';

import { ProductArrService } from './product-arr.service';

describe('ProductArrService', () => {
  let service: ProductArrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductArrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
