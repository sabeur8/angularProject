import { Component, OnInit, inject } from '@angular/core';

import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../services/suggestion.service';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.html',
  styleUrls: ['./suggestions-list.css'],
  standalone: false,
})
export class SuggestionsListComponent implements OnInit {
  private readonly suggestionService = inject(SuggestionService);

  suggestions: Suggestion[] = [];

  ngOnInit(): void {
    this.loadSuggestions();
  }

  deleteSuggestion(id: number): void {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.suggestions = this.suggestions.filter((suggestion) => suggestion.id !== id);
    });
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
