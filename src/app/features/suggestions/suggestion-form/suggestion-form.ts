import { Component, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

import { SuggestionDataService } from '../../../services/suggestion-data.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.html',
  styleUrl: './suggestion-form.css',
  standalone: false,
})
export class SuggestionFormComponent {
  private readonly suggestionDataService = inject(SuggestionDataService);
  private readonly router = inject(Router);

  readonly statusValue = 'en_attente';
  readonly statusLabel = 'en attente';

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre',
  ];

  formModel = {
    title: '',
    description: '',
    category: '',
    date: this.formatDate(new Date()),
    status: this.statusLabel,
  };

  submitSuggestion(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.suggestionDataService.addSuggestion({
      title: this.formModel.title.trim(),
      description: this.formModel.description.trim(),
      category: this.formModel.category,
      date: new Date(),
      status: this.statusValue,
      nbLikes: 0,
    });

    this.router.navigate(['/suggestions']);
  }

  private formatDate(date: Date): string {
    return date.toLocaleDateString('fr-FR');
  }
}
