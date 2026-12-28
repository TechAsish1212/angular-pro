import {
  Component,
  EventEmitter,
  Output,
  inject,
  signal
} from '@angular/core';

import { Auth } from '../../service/auth';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { InputPasswordModule } from 'primeng/inputpassword';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [
    CardModule,
    InputTextModule,
    InputPasswordModule,
    ButtonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authService = inject(Auth);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  @Output() loginSuccess = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  errorMsg = signal<string>('');

  loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  login(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } =
      this.loginForm.getRawValue();

    const success = this.authService.login(
      username,
      password
    );

    if (success) {

      this.errorMsg.set('');

      this.loginSuccess.emit();

      this.loginForm.reset();

      this.router.navigate(['/users'], { replaceUrl: true });

    } else {

      this.errorMsg.set('Invalid Username or Password.');

    }

  }

}