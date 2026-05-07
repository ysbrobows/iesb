import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario } from '../data/usuarios';

@Component({
  selector: 'app-aluno-home',
  templateUrl: './aluno-home.page.html',
  styleUrls: ['./aluno-home.page.scss'],
  standalone: false,
})
export class AlunoHomePage {
  usuario: Usuario | null = null;
  curriculo = '';
  menuAberto = false;

  constructor(private readonly router: Router) {}

  ionViewWillEnter(): void {
    const usuarioSalvo = localStorage.getItem('iesb_usuario_logado');
    this.usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) as Usuario : null;
    const ano = new Date().getFullYear() - 1;
    this.curriculo = `${ano}/3`;
  }

  get nomeUsuario(): string {
    return this.usuario?.nome ?? 'Aluno';
  }

  get matriculaUsuario(): string {
    return this.usuario?.matricula ?? '-';
  }

  get cursoUsuario(): string {
    return this.usuario?.curso ?? '-';
  }

  get dtNascimentoUsuario(): string {
    return this.usuario?.dtNascimento ?? '-';
  }

  get fotoPerfilUsuario(): string {
    return this.usuario?.fotoPerfil ?? 'assets/perfis/renan.jpg';
  }

  get rgUsuario(): string {
    return this.usuario?.rg ?? '-';
  }

  get anoAtual(): number {
    return new Date().getFullYear();
  }

  abrirMenu(): void {
    this.menuAberto = true;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }

  async abrirTelaMenu(titulo: string): Promise<void> {
    this.menuAberto = false;
    await this.router.navigate(['/notificacoes'], {
      queryParams: { titulo }
    });
  }

  async abrirNotificacoes(): Promise<void> {
    this.menuAberto = false;
    await this.router.navigate(['/notificacoes'], {
      queryParams: { titulo: 'Notificações' }
    });
  }

  async abrirCarteirinhaDigital(): Promise<void> {
    this.menuAberto = false;
    await this.router.navigateByUrl('/carteirinha-digital');
  }

  async sair(): Promise<void> {
    this.menuAberto = false;
    localStorage.removeItem('iesb_usuario_logado');
    await this.router.navigateByUrl('/home');
  }
}
