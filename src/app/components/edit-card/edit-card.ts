import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Api } from '../../service/api';
import { User } from '../../model/user.model';

@Component({
  imports: [
    ReactiveFormsModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    CommonModule
  ],
  selector: 'app-edit-card',
  styleUrl: './edit-card.css',
  templateUrl: './edit-card.html',
})
export class EditCard implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userSer = inject(Api);

  userForm!: FormGroup;
  userId!: number;

  loading = true;
  saving = false;
  errorMsg = '';
  successMsg = '';

  ngOnInit(): void {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      website: ['', Validators.required],
      address: this.fb.group({
        street: [''],
        city: [''],
        suite: [''],
        zipcode: ['']
      }),
      company: this.fb.group({
        name: [''],
        bs: [''],
        catchPhrase: ['']
      })
    });

    this.userId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadUser();
  }

  loadUser(): void {
    this.userSer.getUserById(this.userId).subscribe({
      next: (user: User) => {
        this.userForm.patchValue(user);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'User not found';
      }
    });
  }

  get f() {
    return this.userForm.controls;
  }

  get addressControls() {
    return this.userForm.get('address') as FormGroup;
  }

  get companyControls() {
    return this.userForm.get('company') as FormGroup;
  }

  saveUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    const updatedUser: User = {
      id: this.userId,
      ...this.userForm.value
    };

    this.userSer.updateUser(updatedUser).subscribe({
      next: () => {
        this.saving = false;
        this.successMsg = 'User updated successfully';
        this.router.navigate(['/users']);
      },
      error: () => {
        this.saving = false;
        this.errorMsg = 'Unable to update user details';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }
}
  