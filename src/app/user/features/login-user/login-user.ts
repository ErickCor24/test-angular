import { Component, inject, ViewChild } from '@angular/core';
import { InputModule } from '../../../shared/ui/input-module/input-module';
import { Button } from '../../../shared/ui/button/button';
import { UserAuthService } from '../../data-access/user.auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-user',
  imports: [InputModule, Button],
  templateUrl: './login-user.html',
  styleUrl: './login-user.css',
})
export class LoginUser {
  @ViewChild('email') email!: InputModule;
  @ViewChild('password') password!: InputModule;

  private service = inject(UserAuthService);
  private router = inject(Router);

  onSubmit() {
    this.service.login(this.email.value(), this.password.value()).subscribe({
      next: (data: any) => {
        console.log(data.token);
        this.service.saveOnLocalStorage(data.token);
        /* this.router.navigate(['/user/list']); */
      },
      error: (error) => {
        alert(error.message + " don't login");
      }
    });
  }
}
