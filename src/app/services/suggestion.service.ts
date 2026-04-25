import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, switchMap } from 'rxjs';

import { Suggestion } from '../models/suggestion';

type NewSuggestionInput = Omit<Suggestion, 'id'>;

type UpdateSuggestionInput = Omit<Suggestion, 'id'>;

type SuggestionDetailsResponse = {
  success: boolean;
  suggestion: Suggestion;
};

@Injectable({
  providedIn: 'root',
})
export class SuggestionService {
  private readonly http = inject(HttpClient);

  suggestionUrl = 'http://localhost:3000/suggestions';

  getSuggestions(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.suggestionUrl);
  }

  getSuggestionById(id: number): Observable<Suggestion> {
    return this.http.get<SuggestionDetailsResponse>(`${this.suggestionUrl}/${id}`).pipe(
      map((response) => response.suggestion)
    );
  }

  addSuggestion(suggestion: NewSuggestionInput): Observable<Suggestion> {
    return this.getSuggestions().pipe(
      switchMap((suggestions) => {
        const nextId = suggestions.length > 0
          ? Math.max(...suggestions.map((item) => item.id)) + 1
          : 1;

        return this.http.post<Suggestion>(this.suggestionUrl, {
          id: nextId,
          ...suggestion,
        });
      })
    );
  }

  updateSuggestion(id: number, suggestion: UpdateSuggestionInput): Observable<Suggestion> {
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${id}`, {
      id,
      ...suggestion,
    });
  }

  deleteSuggestion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.suggestionUrl}/${id}`);
  }

  updateSuggestionLikes(suggestion: Suggestion): Observable<Suggestion> {
    return this.http.patch<Suggestion>(`${this.suggestionUrl}/${suggestion.id}`, {
      nbLikes: suggestion.nbLikes + 1,
    });
  }
}
