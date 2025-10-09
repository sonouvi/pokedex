import { Injectable, signal } from "@angular/core";
import { delay, Observable, of } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    readonly #isLoggedIn = signal(false);
    readonly isLoggedIn = this.#isLoggedIn.asReadonly();

    login(name: string, password: string): Observable<boolean> {
        const isLoggedin = name === 'Pikachu' && password === 'Pikachu#';
        this.#isLoggedIn.set(isLoggedin);
        return of(isLoggedin).pipe(delay(1000));
    }

}

