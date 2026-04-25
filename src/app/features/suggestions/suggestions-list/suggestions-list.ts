import { Component, inject } from '@angular/core';

import { SuggestionDataService } from '../../../services/suggestion-data.service';
import { Suggestion } from '../../../models/suggestion';

@Component({
  selector: 'app-suggestions-list',
  templateUrl: './suggestions-list.html',
  styleUrls: ['./suggestions-list.css'],
  standalone: false,
})
export class SuggestionsListComponent {
  private readonly suggestionDataService = inject(SuggestionDataService);

  suggestions: Suggestion[] = this.suggestionDataService.getSuggestions();

  trackBySuggestionId(index: number, suggestion: Suggestion): number {
    return suggestion.id;
  }
}
