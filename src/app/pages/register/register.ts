import { Component, ElementRef, viewChild } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonDirective } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Message } from 'primeng/message';

@Component({
  imports: [ReactiveFormsModule, RouterLink, ButtonDirective, InputText, Message],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private readonly formElement = viewChild<ElementRef<HTMLFormElement>>('registerFormElement');

  passwordsMatch: ValidatorFn = (group) => {
    const password: unknown = group.get('password')?.value;
    const confirmation: unknown = group.get('confirmPassword')?.value;

    if (!password || !confirmation) {
      return null;
    }

    return password === confirmation ? null : { passwordMismatch: true };
  };

  registerForm = new FormGroup(
    {
      username: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),

      password: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(8)],
      }),

      confirmPassword: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),

      name: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required],
      }),

      phone: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.pattern(/^09[0-9]{8}$/)],
      }),

      email: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, Validators.email],
      }),
    },
    { validators: this.passwordsMatch },
  );

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      const passwordsDiffer = this.registerForm.hasError('passwordMismatch');
      const firstInvalidField = Object.entries(this.registerForm.controls).find(
        ([name, control]) => control.invalid || (name === 'confirmPassword' && passwordsDiffer),
      )?.[0];

      if (firstInvalidField) {
        this.formElement()
          ?.nativeElement.querySelector<HTMLInputElement>(`#${firstInvalidField}`)
          ?.focus();
      }
      return;
    }
  }
}
