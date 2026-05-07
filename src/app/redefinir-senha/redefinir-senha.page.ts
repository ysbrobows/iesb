import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { USUARIOS } from '../data/usuarios';

@Component({
  selector: 'app-redefinir-senha',
  templateUrl: './redefinir-senha.page.html',
  styleUrls: ['./redefinir-senha.page.scss'],
  standalone: false,
})
export class RedefinirSenhaPage {
  matricula = '';

  constructor(private readonly alertController: AlertController) {}

  async enviarRecuperacao(): Promise<void> {
    const matricula = this.matricula.trim();
    const existe = USUARIOS.some((item) => item.matricula === matricula);

    if (existe) {
      const alert = await this.alertController.create({
        header: 'Sucesso',
        message: 'O link foi enviado para o seu email cadastrado no iesb',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    const alert = await this.alertController.create({
      header: 'Erro',
      message: 'Ocorreu um erro ao processar sua solicitaçao. Tente novamente',
      buttons: ['OK'],
    });
    await alert.present();
  }
}
