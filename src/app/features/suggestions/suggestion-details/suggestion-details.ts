import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.html',
  styleUrls: ['./suggestion-details.css'],
  standalone: false,
})
export class SuggestionDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly suggestionService = inject(SuggestionService);

  suggestionId?: number;

  suggestion?: Suggestion;

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    this.suggestionId = id;
    this.suggestionService.getSuggestionById(id).subscribe((suggestion) => {
      this.suggestion = suggestion;
    });
  }
}
