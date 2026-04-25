import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Suggestion } from '../../../models/suggestion';
import { SuggestionDataService } from '../../../services/suggestion-data.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.html',
  styleUrls: ['./suggestion-details.css'],
  standalone: false,
})
export class SuggestionDetailsComponent {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly suggestionDataService = inject(SuggestionDataService);

  suggestion?: Suggestion;

  constructor() {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.suggestion = this.suggestionDataService.getSuggestionById(id);
  }
}
