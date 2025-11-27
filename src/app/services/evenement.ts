import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evenement } from '../model/evenement.model';
import { Genre } from '../model/genre.model';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  apiURLEvent = 'http://localhost:9080/api/evenements';
  apiURLGenre = 'http://localhost:9080/genres';

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  // -------- EVENEMENTS --------
  listeEvenements(): Observable<Evenement[]> {
    return this.http.get<Evenement[]>(this.apiURLEvent);
  }

  ajouterEvenement(e: Evenement): Observable<Evenement> {
    return this.http.post<Evenement>(this.apiURLEvent, e, this.httpOptions);
  }

  updateEvenement(e: Evenement): Observable<Evenement> {
    return this.http.put<Evenement>(`${this.apiURLEvent}/${e.idEvenement}`, e, this.httpOptions);
  }

  supprimerEvenement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURLEvent}/${id}`);
  }

  consulterEvenement(id: number): Observable<Evenement> {
    return this.http.get<Evenement>(`${this.apiURLEvent}/${id}`);
  }

  // -------- GENRES --------
  listeGenres(): Observable<Genre[]> {
    return this.http.get<Genre[]>(this.apiURLGenre);
  }

  ajouterGenre(g: Genre): Observable<Genre> {
    return this.http.post<Genre>(this.apiURLGenre, g, this.httpOptions);
  }

  updateGenre(g: Genre): Observable<Genre> {
    return this.http.put<Genre>(`${this.apiURLGenre}/${g.idGenre}`, g, this.httpOptions);
  }

  supprimerGenre(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURLGenre}/${id}`);
  }

  consulterGenre(id: number): Observable<Genre> {
    return this.http.get<Genre>(`${this.apiURLGenre}/${id}`);
  }
}
