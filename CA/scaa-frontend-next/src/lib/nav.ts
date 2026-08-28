export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export function findNavLabel(href: string): string | undefined {
  for (const group of navGroups) {
    for (const item of group.items) {
      if (item.href === href) return item.label;
      for (const child of item.children ?? []) {
        if (child.href === href) return child.label;
      }
    }
  }
  return undefined;
}

export const navGroups: NavGroup[] = [
  {
    title: 'Sistemas',
    items: [
      {
        label: 'Clientes',
        href: '/app/em-construcao/clientes',
        children: [
          { label: 'Cliente/Empresa', href: '/app/em-construcao/clientes-cliente' },
          { label: 'Produto & Serviços', href: '/app/em-construcao/clientes-produto-servico' },
          { label: 'Pacotes', href: '/app/em-construcao/clientes-pacote' },
          { label: 'Mapa do Edifício', href: '/app/em-construcao/clientes-mapa' },
        ],
      },
      {
        label: 'Utilizadores',
        href: '/app/em-construcao/utilizadores',
        children: [
          { label: 'Utilizador', href: '/app/em-construcao/utilizador-utilizador' },
          { label: 'Perfil utilizador', href: '/app/em-construcao/utilizador-perfil' },
          { label: 'Grupo Utilizadores', href: '/app/em-construcao/utilizador-grupo' },
        ],
      },
      {
        label: 'Terminal',
        href: '/app/em-construcao/terminal',
        children: [
          { label: 'Terminal', href: '/app/em-construcao/terminal-terminal' },
          { label: 'Tipo Terminal', href: '/app/em-construcao/terminal-tipo' },
          { label: 'Câmeras', href: '/app/em-construcao/terminal-cameras' },
        ],
      },
    ],
  },
  {
    title: 'Configurações',
    items: [
      { label: 'Dias da Semana', href: '/app/dias-semanas' },
      { label: 'Tipo de Documento', href: '/app/tipo-documento' },
      { label: 'Tipo de Moeda', href: '/app/tipo-moeda' },
      { label: 'Tópicos MQTT', href: '/app/topicos' },
      { label: 'Tecnologia de Terminal', href: '/app/tecnologia-terminal' },
      { label: 'Parametrização', href: '/app/parametrizacao' },
    ],
  },
  {
    title: 'Integração',
    items: [
      { label: 'Email', href: '/app/email' },
      { label: 'MapBox', href: '/app/mapbox' },
      { label: 'MQTT', href: '/app/mqtt' },
      { label: 'SMS', href: '/app/sms' },
    ],
  },
];
