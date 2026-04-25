import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FooterComponent } from './core/footer/footer';
import { HeaderComponent } from './core/header/header';
import { HomeComponent } from './core/home/home';
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion';
import { NotfoundComponent } from './core/notfound/notfound';
import { SuggestionDetailsComponent } from './features/suggestions/suggestion-details/suggestion-details';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form';

@NgModule({
  declarations: [
    App,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    ListSuggestionComponent,
    NotfoundComponent,
    SuggestionDetailsComponent,
    SuggestionFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
  ],
  bootstrap: [App]
})
export class AppModule { }
