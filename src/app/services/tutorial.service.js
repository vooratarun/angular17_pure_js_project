import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tutorial } from '../models/tutorial.model';

const baseUrl = 'http://localhost:8080/api/tutorials';

@Injectable({
  providedIn: 'root',
})
export class TutorialService {
  constructor(private http) {}

  getAll(): Observable<Tutorial[]> {
    return this.http.get<Tutorial[]>(baseUrl);
  }

  get(id): Observable {
    return this.http.get(`${baseUrl}/${id}`);
  }

  create(data): Observable {
    return this.http.post(baseUrl, data);
  }

  update(id, data): Observable {
    return this.http.put(`${baseUrl}/${id}`, data);
  }

  delete(id): Observable {
    return this.http.delete(`${baseUrl}/${id}`);
  }

  deleteAll(): Observable {
    return this.http.delete(baseUrl);
  }

  findByTitle(title): Observable<Tutorial[]> {
    return this.http.get<Tutorial[]>(`${baseUrl}?title=${title}`);
  }
}
