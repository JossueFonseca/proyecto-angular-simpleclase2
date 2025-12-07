import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">

      <input type="text" placeholder="Título" formControlName="title">
      <div class="error" *ngIf="form.get('title')?.hasError('required')">Título requerido</div>
      <div class="error" *ngIf="form.get('title')?.hasError('minlength')">Mínimo 3 letras</div>

      <input type="text" placeholder="Autor" formControlName="author">
      <div class="error" *ngIf="form.get('author')?.hasError('required')">Autor requerido</div>

      <button>Guardar</button>

    </form>
  `
})
export class PostFormComponent {

  @Output() postCreated = new EventEmitter<{ title: string, author: string }>();

  form: any;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      author: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.valid) {
      this.postCreated.emit(this.form.value as any);
      this.form.reset();
    }
  }
}
