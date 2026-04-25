import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SuggestionsRoutingModule } from './suggestions-routing-module';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form';
import { SuggestionsComponent } from './suggestions';
import { SuggestionsListComponent } from './suggestions-list/suggestions-list';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details';

@NgModule({
  declarations: [
    SuggestionsComponent,
    SuggestionsListComponent,
    SuggestionDetailsComponent,
    SuggestionFormComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SuggestionsRoutingModule,
  ],
})
export class SuggestionsModule {}
