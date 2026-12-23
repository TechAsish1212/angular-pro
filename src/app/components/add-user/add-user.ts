import {
  Component,
  EventEmitter,
  Output,
  inject
} from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../../model/user.model';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-add-user',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule
  ],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css'
})
export class AddUser {

  private fb = inject(FormBuilder);

  @Output() save = new EventEmitter<User>();
  @Output() cancel = new EventEmitter<void>();

  userForm = this.fb.nonNullable.group({

    name: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    website: ['', Validators.required],

    street: ['', Validators.required],
    suite: [''],
    city: ['', Validators.required],
    zipcode: ['', Validators.required],

    companyName: ['', Validators.required],
    catchPhrase: [''],
    bs: ['']

  });

  submit(): void {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const value = this.userForm.getRawValue();

    const user: User = {

      id: 0,

      name: value.name,
      username: value.username,
      email: value.email,
      phone: value.phone,
      website: value.website,

      address: {
        street: value.street,
        suite: value.suite,
        city: value.city,
        zipcode: value.zipcode
      },

      company: {
        name: value.companyName,
        catchPhrase: value.catchPhrase,
        bs: value.bs
      }

    };

    this.save.emit(user);

    this.userForm.reset();

  }

}