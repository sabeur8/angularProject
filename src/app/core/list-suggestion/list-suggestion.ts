import { Component, inject } from '@angular/core';

import { Suggestion } from '../../models/suggestion';
import { SuggestionDataService } from '../../services/suggestion-data.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.html',
  styleUrl: './list-suggestion.css',
  standalone: false,
})
export class ListSuggestionComponent {
  private readonly suggestionDataService = inject(SuggestionDataService);

  searchTerm = '';

  suggestions: Suggestion[] = this.suggestionDataService.getSuggestions();

  favorites: Suggestion[] = [];

  get filteredSuggestions(): Suggestion[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.suggestions;
    }

    return this.suggestions.filter((suggestion) =>
      suggestion.title.toLowerCase().includes(term) ||
      suggestion.category.toLowerCase().includes(term)
    );
  }

  likeSuggestion(suggestion: Suggestion): void {
    if (suggestion.status === 'refusee') {
      return;
    }

    suggestion.nbLikes += 1;
  }

  addToFavorites(suggestion: Suggestion): void {
    if (suggestion.status === 'refusee') {
      return;
    }

    const alreadyExists = this.favorites.some((favorite) => favorite.id === suggestion.id);

    if (!alreadyExists) {
      this.favorites.push(suggestion);
    }
  }

  isFavorite(suggestion: Suggestion): boolean {
    return this.favorites.some((favorite) => favorite.id === suggestion.id);
  }

  trackBySuggestionId(index: number, suggestion: Suggestion): number {
    return suggestion.id;
  }
}
