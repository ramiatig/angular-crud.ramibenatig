import { Component, OnInit } from '@angular/core';
import { User } from '../models/user.model';
import { UserRamiBenatigService } from '../services/user-rami-benatig.service';
@Component({
  selector: 'app-user-list-rami-benatig',
  templateUrl: './user-list-rami-benatig.component.html'
})
export class UserListRamiBenatigComponent implements OnInit {

  users: User[] = [];
  user: User = { name: '', email: '' };
  isEdit: boolean = false;

  constructor(private userService: UserRamiBenatigService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.users = this.userService.getUsers();
  }

  addOrUpdateUser(): void {
    if (this.isEdit) {
      this.userService.updateUser(this.user);
      this.isEdit = false;
    } else {
      this.userService.addUser(this.user);
    }
    this.user = { name: '', email: '' };
    this.loadUsers();
  }

  editUser(user: User): void {
    this.user = { ...user };
    this.isEdit = true;
  }

  deleteUser(id: number): void {
    this.userService.deleteUser(id);
    this.loadUsers();
  }
}
