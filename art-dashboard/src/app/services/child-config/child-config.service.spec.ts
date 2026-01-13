import { TestBed } from '@angular/core/testing';

import { ChildConfigService } from './child-config.service';

describe('ChildConfigService', () => {
  let service: ChildConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChildConfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
