import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AlunoHomePageRoutingModule } from './aluno-home-routing.module';
import { AlunoHomePage } from './aluno-home.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    AlunoHomePageRoutingModule
  ],
  declarations: [AlunoHomePage]
})
export class AlunoHomePageModule {}
