import {
  Component,
  inject,
  OnDestroy,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Observable, Subject, takeUntil } from 'rxjs';

import { Api } from '../../service/api';
import { Auth } from '../../service/auth';
import { User } from '../../model/user.model';
import { WebConfigService } from '../../service/wb-config';

import { Card } from '../card/card';
import { UserList } from '../user-list/user-list';
import { AddUser } from '../add-user/add-user';
import { Login } from '../login/login';

import { SelectButtonModule } from 'primeng/selectbutton';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { AvatarModule } from 'primeng/avatar';

import {
  ConfirmationService,
  MessageService
} from 'primeng/api';

type PendingAction =
  | { type: 'add' }
  | { type: 'edit'; id: number }
  | { type: 'delete'; id: number }
  | null;

type MainTab = 'users' | 'web-configuration';

type ConfigurationTab =
  | 'header'
  | 'sidebar'
  | 'layout'
  | 'footer'
  | 'theme';

@Component({
  selector: 'app-users',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,

    Card,
    UserList,
    AddUser,
    Login,

    SelectButtonModule,
    ToastModule,
    ConfirmDialogModule,
    ButtonModule,
    DialogModule,
    AutoCompleteModule,
    AvatarModule
  ],

  templateUrl: './users.html',
  styleUrl: './users.css',

  providers: [
    MessageService,
    ConfirmationService
  ]
})
export class Users implements OnInit, OnDestroy {

  private userSer = inject(Api);
  private authSer = inject(Auth);
  private router = inject(Router);
  private wbConfig = inject(WebConfigService);

  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  private destroy$ = new Subject<void>();


  sidebarWidth = this.wbConfig.DEFAULT_SIDEBAR_WIDTH;
  readonly minSidebarWidth = this.wbConfig.MIN_SIDEBAR_WIDTH;
  readonly maxSidebarWidth = this.wbConfig.MAX_SIDEBAR_WIDTH;

  get sliderFillPercent(): number {
    const range = this.maxSidebarWidth - this.minSidebarWidth;
    if (range <= 0) return 0;
    return ((this.sidebarWidth - this.minSidebarWidth) / range) * 100;
  }

  onSidebarWidthInput(event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.wbConfig.setSidebarWidth(value);
  }



  users$!: Observable<User[]>;

  loading = true;
  errorMsg = '';
  totalUsers = 0;

  openAddUser = false;
  openLoginDialog = false;

  pendingAction: PendingAction = null;

  layout: 'grid' | 'list' = 'grid';

  layoutOptions = [
    { icon: 'pi pi-th-large', value: 'grid' },
    { icon: 'pi pi-table', value: 'list' }
  ];

  scrollMode: 'pagination' | 'infinite' = 'pagination';

  scrollModeOptions = [
    { icon: 'pi pi-book', label: 'Pagination', value: 'pagination' },
    { icon: 'pi pi-arrows-v', label: 'Infinite Scroll', value: 'infinite' }
  ];

  currentPage = 1;
  pageSize = 6;

  displayedUsers: User[] = [];
  infinitePage = 1;
  infinitePageSize = 6;
  loadingMore = false;

  selectedUser: User | undefined;
  filteredUser: User[] = [];
  searchText = '';

  activeTab: MainTab = 'users';
  activeConfigurationTab: ConfigurationTab = 'header';

  openWebConfiguration(): void {
    this.activeTab = 'web-configuration';
  }

  openUsers(): void {
    this.activeTab = 'users';
  }

  selectConfigurationTab(tab: ConfigurationTab): void {
    this.activeConfigurationTab = tab;
  }

  get filteredUsers(): User[] {
    const users = this.userSer.userSubject.value;

    if (!this.selectedUser) {
      return users;
    }

    return users.filter(user => user.id === this.selectedUser?.id);
  }

  get totalPages(): number {
    return Math.max(
      1,
      Math.ceil(this.filteredUsers.length / this.pageSize)
    );
  }

  get visibleUsers(): User[] {
    const users = this.filteredUsers;
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return users.slice(start, end);
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  get allUsersLoaded(): boolean {
    return this.displayedUsers.length >= this.filteredUsers.length;
  }

  resetInfiniteScroll(): void {
    this.infinitePage = 1;
    this.displayedUsers = [];
    this.loadingMore = false;
  }

  loadMoreUsers(): void {
    if (this.loading || this.loadingMore || this.allUsersLoaded) {
      return;
    }

    this.loadingMore = true;

    const users = this.filteredUsers;
    const start = (this.infinitePage - 1) * this.infinitePageSize;
    const end = start + this.infinitePageSize;
    const nextUsers = users.slice(start, end);

    if (nextUsers.length > 0) {
      this.displayedUsers = [...this.displayedUsers, ...nextUsers];
      this.infinitePage++;
    }

    this.loadingMore = false;
  }

  onUsersScroll(event: Event): void {
    if (this.scrollMode !== 'infinite') {
      return;
    }

    if (this.loading || this.loadingMore || this.allUsersLoaded) {
      return;
    }

    const element = event.target as HTMLElement;

    const distanceFromBottom =
      element.scrollHeight -
      element.scrollTop -
      element.clientHeight;

    if (distanceFromBottom <= 150) {
      this.loadMoreUsers();
    }
  }

  loadingModeChange(): void {
    this.currentPage = 1;
    this.resetInfiniteScroll();

    if (this.scrollMode === 'infinite' && !this.loading) {
      this.loadMoreUsers();
    }
  }

  searchUsers(event: { query: string }): void {
    const query = event.query.toLowerCase().trim();
    const users = this.userSer.userSubject.value;

    this.filteredUser = users.filter(user => {
      const name = user.name?.toLowerCase() || '';
      const username = user.username?.toLowerCase() || '';
      const email = user.email?.toLowerCase() || '';
      const phone = String(user.phone ?? '').toLowerCase();

      return (
        name.includes(query) ||
        username.includes(query) ||
        email.includes(query) ||
        phone.includes(query)
      );
    });
  }

  onUserModelChange(user: User | undefined): void {
    this.selectedUser = user;
    this.currentPage = 1;
    this.resetInfiniteScroll();

    if (this.scrollMode === 'infinite' && !this.loading) {
      this.loadMoreUsers();
    }
  }

  ngOnInit(): void {
    this.users$ = this.userSer.users$;

    this.wbConfig.sidebarWidth$
      .pipe(takeUntil(this.destroy$))
      .subscribe(width => {
        this.sidebarWidth = width;
      });

    this.userSer.getUsers().subscribe({
      next: (users) => {
        this.loading = false;
        this.totalUsers = users.length;
        this.currentPage = 1;
        this.resetInfiniteScroll();

        if (this.scrollMode === 'infinite') {
          this.loadMoreUsers();
        }
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'Failed to load users';
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private requireLogin(
    action: Exclude<PendingAction, null>
  ): boolean {
    if (!this.authSer.isLoggedIn()) {
      this.pendingAction = action;
      this.openLoginDialog = true;
      return false;
    }

    return true;
  }

  addNew(): void {
    if (!this.requireLogin({ type: 'add' })) {
      return;
    }

    this.openAddUser = true;
  }

  addUser(user: User): void {
    if (!this.authSer.isLoggedIn()) {
      this.openAddUser = false;
      this.requireLogin({ type: 'add' });
      return;
    }

    this.userSer.addUser(user);
    this.openAddUser = false;

    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'User added successfully'
    });
  }

  closeAddUser(): void {
    this.openAddUser = false;
  }

  editUser(id: number): void {
    if (!this.requireLogin({ type: 'edit', id })) {
      return;
    }

    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: number): void {
    if (!this.requireLogin({ type: 'delete', id })) {
      return;
    }

    this.confirmDelete(id);
  }

  private confirmDelete(id: number): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this user?',
      header: 'Delete Confirmation',
      icon: 'pi pi-exclamation-triangle',
      acceptButtonStyleClass: 'p-button-danger',

      accept: () => {
        if (!this.authSer.isLoggedIn()) {
          this.requireLogin({ type: 'delete', id });
          return;
        }

        this.userSer.deleteUser(id).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Deleted',
              detail: 'User deleted successfully'
            });

            this.currentPage = Math.min(
              this.currentPage,
              this.totalPages
            );

            this.resetInfiniteScroll();

            if (this.scrollMode === 'infinite') {
              this.loadMoreUsers();
            }
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Unable to delete user'
            });
          }
        });
      }
    });
  }

  loginSuccess(): void {
    this.openLoginDialog = false;

    const action = this.pendingAction;
    this.pendingAction = null;

    this.messageService.add({
      severity: 'success',
      summary: 'Login Successful',
      detail: 'Welcome! You are now logged in.'
    });

    if (!action) {
      return;
    }

    switch (action.type) {
      case 'add':
        this.openAddUser = true;
        break;
      case 'edit':
        this.router.navigate(['/users/edit', action.id]);
        break;
      case 'delete':
        this.confirmDelete(action.id);
        break;
    }
  }

  closeLoginDialog(): void {
    this.openLoginDialog = false;
    this.pendingAction = null;
  }
}