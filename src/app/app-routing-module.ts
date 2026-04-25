import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion';
import { HomeComponent } from './core/home/home';
import { NotfoundComponent } from './core/notfound/notfound';
import { SuggestionDetailsComponent } from './features/suggestions/suggestion-details/suggestion-details';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'suggestions',
    component: ListSuggestionComponent,
   },
   {
    path: 'suggestions/new',
    component: SuggestionFormComponent,
   },
   {
    path: 'suggestions/edit/:id',
    component: SuggestionFormComponent,
   },
   {
    path: 'suggestions/:id',
    component: SuggestionDetailsComponent,
  },
  {
    path: 'users',
    loadChildren: () => import('./features/users/users-module').then((m) => m.UsersModule),
  },
  {
    path: '**',
    component: NotfoundComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
