export interface Usuario {
  nome: string;
  dtNascimento: string;
  rg: string;
  matricula: string;
  curso: string;
  senha: string;
  fotoPerfil: string;
}

export const USUARIOS: Usuario[] = [
  {
    nome: 'Renan Costa dos Santos',
    dtNascimento: '17/12/1991',
    rg: '2531160',
    matricula: '2373171005',
    curso: 'Análise e Desenvolvimento de Sistemas',
    senha: '123456',
    fotoPerfil: 'assets/perfis/renan.jpg',
  },
  {
    nome: 'Eduarda Cristina Coutinho de Farias',
    dtNascimento: '04/12/1992',
    rg: '3045236',
    matricula: '2573171006',
    curso: 'Análise e Desenvolvimento de Sistemas',
    senha: '123456',
    fotoPerfil: 'assets/perfis/eduarda-cristina-coutinho-de-farias.png',
  },
  {
    nome: 'Drielly Costa dos Santos',
    dtNascimento: '24/04/2003',
    rg: '3224906',
    matricula: '2573171004',
    curso: 'Publicidade e Propaganda',
    senha: '123456',
    fotoPerfil: 'assets/perfis/drielly-costa-dos-santos.png',
  },
];
