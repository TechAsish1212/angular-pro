
import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { CommonModule } from '@angular/common';

import { User } from '../../model/user.model';

@Component({
  selector: 'app-card',
  imports: [
    CardModule,
    ButtonModule,
    DialogModule,
    CommonModule
  ],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {

  @Input() user!: User;

  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();

  showDetails = false;

  onEdit(): void {
    this.edit.emit(this.user.id);
  }

  onDelete(): void {
    this.delete.emit(this.user.id);
  }

  onView(): void {
    this.showDetails = true;
  }

}
