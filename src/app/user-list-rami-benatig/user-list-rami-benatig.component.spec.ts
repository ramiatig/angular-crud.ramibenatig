import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListRamiBenatigComponent } from './user-list-rami-benatig.component';

describe('UserListRamiBenatigComponent', () => {
  let component: UserListRamiBenatigComponent;
  let fixture: ComponentFixture<UserListRamiBenatigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListRamiBenatigComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListRamiBenatigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
