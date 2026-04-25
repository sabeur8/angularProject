import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SuggestionFormComponent } from './suggestion-form/suggestion-form';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details';
import { SuggestionsComponent } from './suggestions';
import { SuggestionsListComponent } from './suggestions-list/suggestions-list';

const routes: Routes = [
  {
    path: '',
    component: SuggestionsComponent,
    children: [
      {
        path: '',
        component: SuggestionsListComponent,
      },
      {
        path: 'new',
        component: SuggestionFormComponent,
      },
      {
        path: ':id',
        component: SuggestionDetailsComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SuggestionsRoutingModule {}
