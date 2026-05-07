import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarteirinhaDigitalPage } from './carteirinha-digital.page';

const routes: Routes = [
  {
    path: '',
    component: CarteirinhaDigitalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarteirinhaDigitalPageRoutingModule {}
