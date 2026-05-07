import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { CarteirinhaDigitalPageRoutingModule } from './carteirinha-digital-routing.module';
import { CarteirinhaDigitalPage } from './carteirinha-digital.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    CarteirinhaDigitalPageRoutingModule
  ],
  declarations: [CarteirinhaDigitalPage]
})
export class CarteirinhaDigitalPageModule {}
