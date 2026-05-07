import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlunoHomePage } from './aluno-home.page';

const routes: Routes = [
  {
    path: '',
    component: AlunoHomePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AlunoHomePageRoutingModule {}
