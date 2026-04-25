import { Component, OnInit, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';

import { SuggestionService } from '../../../services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.html',
  styleUrl: './suggestion-form.css',
  standalone: false,
})
export class SuggestionFormComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly suggestionService = inject(SuggestionService);
  private readonly router = inject(Router);

  readonly statusValue = 'en_attente';
  readonly statusLabel = 'en attente';

  suggestionId?: number;

  isEditMode = false;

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

  ngOnInit(): void {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));

    if (!Number.isNaN(id) && id > 0) {
      this.suggestionId = id;
      this.isEditMode = true;

      this.suggestionService.getSuggestionById(id).subscribe((suggestion) => {
        this.formModel = {
          title: suggestion.title,
          description: suggestion.description,
          category: suggestion.category,
          date: this.formatDate(new Date(suggestion.date)),
          status: suggestion.status === 'en_attente' ? this.statusLabel : suggestion.status,
        };
      });
    }
  }

  submitSuggestion(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const payload = {
      title: this.formModel.title.trim(),
      description: this.formModel.description.trim(),
      category: this.formModel.category,
      date: new Date(),
      status: this.statusValue,
      nbLikes: 0,
    };

    if (this.isEditMode && this.suggestionId) {
      this.suggestionService.getSuggestionById(this.suggestionId).subscribe((currentSuggestion) => {
        this.suggestionService.updateSuggestion(this.suggestionId!, {
          ...payload,
          date: new Date(currentSuggestion.date),
          status: currentSuggestion.status,
          nbLikes: currentSuggestion.nbLikes,
        }).subscribe(() => {
          this.router.navigate(['/suggestions'], { replaceUrl: true });
        });
      });

      return;
    }

    this.suggestionService.addSuggestion(payload).subscribe(() => {
      this.router.navigate(['/suggestions'], { replaceUrl: true });
    });
  }

  private formatDate(date: Date): string {
    return date.toLocaleDateString('fr-FR');
  }
}
