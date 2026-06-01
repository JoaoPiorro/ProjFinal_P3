// Dados fictícios para demonstração visual (2ª Meta)
// Estes dados serão substituídos pelas chamadas reais à API na 3ª Meta

export const mockUser = {
  id: 1,
  nome: "João Matos",
  email: "jpmfpiorro@gmail.com",
  telefone: "932 290 672",
};

export const mockVeiculos = [
  { id: 1, marca: "Volkswagen", modelo: "Golf", matricula: "AB-12-CD", id_utilizador: 1, createdAt: "2024-03-10T10:00:00Z" },
  { id: 2, marca: "Renault",    modelo: "Clio", matricula: "EF-34-GH", id_utilizador: 1, createdAt: "2024-05-22T14:30:00Z" },
  { id: 3, marca: "BMW",        modelo: "320i", matricula: "IJ-56-KL", id_utilizador: 1, createdAt: "2024-08-01T09:15:00Z" },
];

export const mockServicos = [
  { id: 1,  nome: "Mudança de óleo",           descricao: "Mudança de óleo e filtro",                      preco: 45.00  },
  { id: 2,  nome: "Revisão completa",           descricao: "Revisão geral do veículo — 30 pontos",          preco: 120.00 },
  { id: 3,  nome: "Substituição de travões",    descricao: "Troca de pastilhas e discos de travão",         preco: 180.00 },
  { id: 4,  nome: "Alinhamento e equilibragem", descricao: "Alinhamento de direção e equilibragem de rodas",preco: 35.00  },
  { id: 5,  nome: "Ar condicionado",            descricao: "Carga e revisão do sistema de A/C",             preco: 60.00  },
  { id: 6,  nome: "Diagnóstico electrónico",    descricao: "Leitura e limpeza de erros OBD",                preco: 25.00  },
  { id: 7,  nome: "Substituição de pneus",      descricao: "Montagem e balanceamento de 4 pneus",           preco: 200.00 },
  { id: 8,  nome: "Inspeção periódica (IPO)",   descricao: "Preparação e acompanhamento à IPO",             preco: 40.00  },
];

export const mockPedidos = [
  {
    id: 1,
    descricao: "Mudança de óleo e revisão geral",
    estado: "concluido",
    id_utilizador: 1,
    id_veiculo: 1,
    veiculo: { marca: "Volkswagen", modelo: "Golf", matricula: "AB-12-CD" },
    createdAt: "2025-01-15T09:00:00Z",
  },
  {
    id: 2,
    descricao: "O carro faz barulho ao travar — verificação dos travões",
    estado: "em_progresso",
    id_utilizador: 1,
    id_veiculo: 2,
    veiculo: { marca: "Renault", modelo: "Clio", matricula: "EF-34-GH" },
    createdAt: "2025-03-20T14:00:00Z",
  },
  {
    id: 3,
    descricao: "Revisão anual completa",
    estado: "pendente",
    id_utilizador: 1,
    id_veiculo: 3,
    veiculo: { marca: "BMW", modelo: "320i", matricula: "IJ-56-KL" },
    createdAt: "2025-05-01T10:30:00Z",
  },
];

export const mockPagamentos = [
  { id: 1, valor: 165.00, metodo: "mbway",  estado: "pago",    id_pedido: 1, createdAt: "2025-01-15T12:00:00Z" },
  { id: 2, valor: 180.00, metodo: "cartao", estado: "pendente", id_pedido: 2, createdAt: "2025-03-20T16:00:00Z" },
  { id: 3, valor: 120.00, metodo: "mbway",  estado: "pendente", id_pedido: 3, createdAt: "2025-05-01T11:00:00Z" },
];

// Todos os pedidos de todos os utilizadores (para o painel admin)
export const mockPedidosAdmin = [
  ...mockPedidos,
  {
    id: 4,
    descricao: "Alinhamento de direção",
    estado: "concluido",
    id_utilizador: 2,
    id_veiculo: 4,
    veiculo: { marca: "Toyota", modelo: "Yaris", matricula: "MN-78-OP" },
    createdAt: "2025-04-10T09:00:00Z",
  },
  {
    id: 5,
    descricao: "Carga de ar condicionado",
    estado: "pendente",
    id_utilizador: 3,
    id_veiculo: 5,
    veiculo: { marca: "Ford", modelo: "Focus", matricula: "QR-90-ST" },
    createdAt: "2025-05-05T11:00:00Z",
  },
];

export const mockStatsAdmin = {
  totalPedidos: 5,
  totalVeiculos: 5,
  totalUtilizadores: 3,
  pedidosPendentes: 2,
  pedidosEmProgresso: 1,
  pedidosConcluidos: 2,
};
