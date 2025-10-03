import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../data-access/user.service';
import { UserDTO } from '../../../models/userDTO';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule, MatProgressSpinnerModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList implements OnInit {

  users: UserDTO[] = [];
  isLoading = true;
  isError = false;
  token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30'

  service = inject(UserService);

  ngOnInit(): void {
    this.isLoading = true;
    this.getAll();
  }

  getAll() {
    this.service.getAll().subscribe({ 
      next: (data) => {
        this.users = data
      },
      error: (e) => {
        console.error(e); 
        this.isError = true;
        this.isLoading = false;
      },
      complete: () =>{ 
        console.log('Done')
        this.isLoading = false;
      }
    });
  }


}
