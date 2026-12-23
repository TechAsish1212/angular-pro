import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { User } from '../../model/user.model';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { Auth } from '../../service/auth';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule,ButtonModule,TableModule,DialogModule],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList {

  private authSer=inject(Auth);
  private router=inject(Router);  

  @Input() users: User[] = [];
  @Output() edit = new EventEmitter<number>()
  @Output() delete = new EventEmitter<number>()

  selectedUser: User | null = null;
  showDetails = false;

  onView(user:User):void{
    this.selectedUser=user;
    this.showDetails=true;
  }

  onEdit(id:number):void{
    this.edit.emit(id);
  }

  onDelete(id:number):void{
    this.delete.emit(id);
  }

}
