import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'redefinir-senha',
    loadChildren: () => import('./redefinir-senha/redefinir-senha.module').then( m => m.RedefinirSenhaPageModule)
  },
  {
    path: 'aluno-home',
    loadChildren: () => import('./aluno-home/aluno-home.module').then( m => m.AlunoHomePageModule)
  },
  {
    path: 'notificacoes',
    loadChildren: () => import('./notificacoes-center/notificacoes-center.module').then( m => m.NotificacoesCenterPageModule)
  },
  {
    path: 'carteirinha-digital',
    loadChildren: () => import('./carteirinha-digital/carteirinha-digital.module').then( m => m.CarteirinhaDigitalPageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
