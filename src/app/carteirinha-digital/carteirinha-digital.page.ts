import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import * as JsBarcode from 'jsbarcode';
import { Usuario } from '../data/usuarios';

@Component({
  selector: 'app-carteirinha-digital',
  templateUrl: './carteirinha-digital.page.html',
  styleUrls: ['./carteirinha-digital.page.scss'],
  standalone: false,
})
export class CarteirinhaDigitalPage implements AfterViewInit {
  usuario: Usuario | null = null;
  mostrarVerso = false;
  @ViewChild('barcodeSvg') barcodeSvg?: ElementRef<SVGSVGElement>;

  ionViewWillEnter(): void {
    const usuarioSalvo = localStorage.getItem('iesb_usuario_logado');
    this.usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) as Usuario : null;
    this.renderizarBarcode();
  }

  ngAfterViewInit(): void {
    this.renderizarBarcode();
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

  alternarLado(): void {
    this.mostrarVerso = !this.mostrarVerso;
  }

  private renderizarBarcode(): void {
    if (!this.barcodeSvg?.nativeElement || !this.matriculaUsuario || this.matriculaUsuario === '-') {
      return;
    }
    JsBarcode(this.barcodeSvg.nativeElement, this.matriculaUsuario, {
      format: 'CODE128',
      displayValue: false,
      margin: 0,
      width: 1.4,
      height: 40,
      background: '#ffffff',
      lineColor: '#000000',
    });
  }
}
