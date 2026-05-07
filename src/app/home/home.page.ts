import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { USUARIOS } from '../data/usuarios';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  matricula = '';
  senha = '';
  lembrarCredenciais = false;
  mostrarSenha = false;

  constructor(
    private readonly router: Router,
    private readonly alertController: AlertController
  ) {}

  ionViewWillEnter(): void {
    const lembrar = localStorage.getItem('iesb_lembrar_credenciais') === 'true';
    this.lembrarCredenciais = lembrar;

    if (lembrar) {
      this.matricula = localStorage.getItem('iesb_matricula') ?? '';
      this.senha = localStorage.getItem('iesb_senha') ?? '';
      return;
    }

    this.matricula = '';
    this.senha = '';
  }

  alternarLembrar(): void {
    this.lembrarCredenciais = !this.lembrarCredenciais;

    if (this.lembrarCredenciais) {
      localStorage.setItem('iesb_lembrar_credenciais', 'true');
      this.atualizarCredenciaisSalvas();
      return;
    }

    localStorage.setItem('iesb_lembrar_credenciais', 'false');
    localStorage.removeItem('iesb_matricula');
    localStorage.removeItem('iesb_senha');
  }

  atualizarCredenciaisSalvas(): void {
    if (!this.lembrarCredenciais) {
      return;
    }

    localStorage.setItem('iesb_matricula', this.matricula);
    localStorage.setItem('iesb_senha', this.senha);
  }

  async entrar(): Promise<void> {
    const matricula = this.matricula.trim();
    const senha = this.senha.trim();
    const usuario = USUARIOS.find((item) => item.matricula === matricula && item.senha === senha);
    if (!usuario) {
      const alert = await this.alertController.create({
        header: 'Dados inválidos',
        message: 'Verifique matrícula e senha.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    localStorage.setItem('iesb_usuario_logado', JSON.stringify(usuario));
    await this.router.navigateByUrl('/aluno-home');
  }

}
