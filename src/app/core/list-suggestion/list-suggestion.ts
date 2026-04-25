import { Component, OnInit, inject } from '@angular/core';

import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../../services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.html',
  styleUrl: './list-suggestion.css',
  standalone: false,
})
export class ListSuggestionComponent implements OnInit {
  private readonly suggestionService = inject(SuggestionService);

  searchTerm = '';

  suggestions: Suggestion[] = [];

  favorites: Suggestion[] = [];

  ngOnInit(): void {
    this.loadSuggestions();
  }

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

    this.suggestionService.updateSuggestionLikes(suggestion).subscribe((updatedSuggestion) => {
      this.suggestions = this.suggestions.map((item) =>
        item.id === updatedSuggestion.id ? updatedSuggestion : item
      );
    });
  }

  deleteSuggestion(id: number): void {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.suggestions = this.suggestions.filter((suggestion) => suggestion.id !== id);
      this.favorites = this.favorites.filter((favorite) => favorite.id !== id);
    });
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

  private loadSuggestions(): void {
    this.suggestionService.getSuggestions().subscribe((suggestions) => {
      this.suggestions = suggestions;
    });
  }
}
