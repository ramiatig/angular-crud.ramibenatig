import { TestBed } from '@angular/core/testing';

import { UserRamiBenatigService } from './user-rami-benatig.service';

describe('UserRamiBenatigService', () => {
  let service: UserRamiBenatigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserRamiBenatigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
