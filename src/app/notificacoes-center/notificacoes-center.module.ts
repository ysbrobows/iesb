import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { NotificacoesCenterPageRoutingModule } from './notificacoes-center-routing.module';
import { NotificacoesCenterPage } from './notificacoes-center.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    NotificacoesCenterPageRoutingModule
  ],
  declarations: [NotificacoesCenterPage]
})
export class NotificacoesCenterPageModule {}
