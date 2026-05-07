import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-notificacoes-center',
  templateUrl: './notificacoes-center.page.html',
  styleUrls: ['./notificacoes-center.page.scss'],
  standalone: false,
})
export class NotificacoesCenterPage {
  titulo = 'Notificações';

  constructor(private readonly route: ActivatedRoute) {}

  ionViewWillEnter(): void {
    this.titulo = this.route.snapshot.queryParamMap.get('titulo') ?? 'Notificações';
  }
}
