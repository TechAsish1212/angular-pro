import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core'; // Removed unused 'Service' import
import { User } from '../model/user.model';
import { BehaviorSubject, Observable, of, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Api {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/users';

  userSubject = new BehaviorSubject<User[]>([]);
  users$ = this.userSubject.asObservable();

  addUser(user: User): void {
    const currentUsers = this.userSubject.value;
    const newId = currentUsers.length ? Math.max(...currentUsers.map(u => u.id)) + 1 : 1;

    const newUser:User={
      ...user,
      id:newId
    };

    this.userSubject.next([
      newUser,
      ...currentUsers
    ])

  }

  getUserById(id: number): Observable<User> {
    const existing = this.userSubject.value.find((u) => u.id === id);
    if (existing) {
      return of(existing);
    }
    return this.http.get<User>(`${this.url}/${id}`);
  }

  getUsers(): Observable<User[]> {
    if (this.userSubject.value.length > 0) {
      return this.users$;
    }
    return this.http.get<User[]>(this.url).pipe(
      tap((users) => this.userSubject.next(users))
    );
  }

  updateUser(user: User): Observable<User> {
    return this.http.patch<User>(`${this.url}/${user.id}`, user).pipe(
      tap(() => {
        const users = this.userSubject.value;
        const updatedUsers = users.map((u) =>
          u.id === user.id ? { ...u, ...user } : u
        );
        this.userSubject.next(updatedUsers);
      })
    );
  }

  deleteUser(id: number): Observable<User> {
    return this.http.delete<User>(`${this.url}/${id}`).pipe(
      tap(() => {
        const users = this.userSubject.value;
        this.userSubject.next(users.filter((u) => u.id !== id));
      })
    );
  }
}
