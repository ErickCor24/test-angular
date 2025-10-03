import { Component, inject, OnInit } from '@angular/core';
import { Son } from "../son/son";
import { User } from '../../../models/user';
import { AuthenticateService } from '../../../core/data-access/authenticate.service';

@Component({
  selector: 'app-father',
  imports: [Son],
  templateUrl: './father.html',
  styleUrl: './father.css'
})
export class Father implements OnInit{

  name: string = "Hello";
  private authService = inject(AuthenticateService);

  ngOnInit(): void {
    console.log(this.authService.getToken().toString());
  }

  pushFather(user: User) {
    console.log(user);
  }

}
