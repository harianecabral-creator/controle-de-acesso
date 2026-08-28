export type FieldType = 'text' | 'password' | 'number' | 'checkbox';

export interface ResourceField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
}

export interface ResourceColumn {
  key: string;
  label: string;
}

export interface TestAction {
  label: string;
  path: string;
}

export interface ResourceConfig {
  slug: string;
  apiPath: string;
  title: string;
  singularTitle: string;
  columns: ResourceColumn[];
  fields: ResourceField[];
  searchable: boolean;
  testActions?: TestAction[];
  smsTestDialog?: boolean;
}

export const resources: Record<string, ResourceConfig> = {
  'dias-semanas': {
    slug: 'dias-semanas',
    apiPath: 'configuracao/dias_semanas',
    title: 'Dias da Semana',
    singularTitle: 'Dia da Semana',
    columns: [
      { key: 'codigo', label: 'Código' },
      { key: 'desig', label: 'Designação' },
    ],
    fields: [
      { name: 'codigo', label: 'Código', type: 'text', required: true },
      { name: 'desig', label: 'Designação', type: 'text', required: true },
    ],
    searchable: true,
  },
  'tipo-documento': {
    slug: 'tipo-documento',
    apiPath: 'configuracao/documento_tp',
    title: 'Tipos de Documento',
    singularTitle: 'Tipo de Documento',
    columns: [
      { key: 'nome', label: 'Nome' },
      { key: 'descricao', label: 'Descrição' },
    ],
    fields: [
      { name: 'nome', label: 'Nome', type: 'text', required: true },
      { name: 'descricao', label: 'Descrição', type: 'text', required: true },
    ],
    searchable: true,
  },
  'tipo-moeda': {
    slug: 'tipo-moeda',
    apiPath: 'configuracao/moedas',
    title: 'Tipos de Moeda',
    singularTitle: 'Tipo de Moeda',
    columns: [
      { key: 'codigo', label: 'Código' },
      { key: 'desg', label: 'Designação' },
      { key: 'simbolo', label: 'Símbolo' },
      { key: 'flag_default', label: 'Padrão' },
    ],
    fields: [
      { name: 'codigo', label: 'Código', type: 'text', required: true },
      { name: 'desg', label: 'Designação', type: 'text', required: true },
      { name: 'simbolo', label: 'Símbolo', type: 'text', required: true },
      { name: 'flag_default', label: 'Moeda padrão', type: 'checkbox' },
    ],
    searchable: true,
  },
  'tecnologia-terminal': {
    slug: 'tecnologia-terminal',
    apiPath: 'configuracao/tecnologias',
    title: 'Tecnologias de Terminal',
    singularTitle: 'Tecnologia de Terminal',
    columns: [
      { key: 'nome', label: 'Nome' },
      { key: 'dados_utilizador', label: 'Dados do Utilizador' },
    ],
    fields: [
      { name: 'nome', label: 'Nome', type: 'text', required: true },
      {
        name: 'dados_utilizador',
        label: 'Dados do Utilizador',
        type: 'text',
        required: true,
      },
    ],
    searchable: true,
  },
  topicos: {
    slug: 'topicos',
    apiPath: 'configuracao/topicos',
    title: 'Tópicos MQTT',
    singularTitle: 'Tópico MQTT',
    columns: [
      { key: 'nome', label: 'Nome' },
      { key: 'dataUser', label: 'Dados do Utilizador' },
    ],
    fields: [
      { name: 'nome', label: 'Nome', type: 'text', required: true },
      {
        name: 'dataUser',
        label: 'Dados do Utilizador',
        type: 'text',
        required: true,
      },
    ],
    searchable: true,
  },
  email: {
    slug: 'email',
    apiPath: 'integracao/email',
    title: 'Servidores de Email',
    singularTitle: 'Servidor de Email',
    columns: [
      { key: 'host', label: 'Host' },
      { key: 'port', label: 'Porta' },
      { key: 'username', label: 'Utilizador' },
      { key: 'secure', label: 'Seguro' },
    ],
    fields: [
      { name: 'host', label: 'Host', type: 'text', required: true },
      { name: 'port', label: 'Porta', type: 'text', required: true },
      { name: 'username', label: 'Utilizador', type: 'text', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true },
      { name: 'secure', label: 'Conexão segura (SSL)', type: 'checkbox' },
    ],
    searchable: false,
    testActions: [{ label: 'Testar servidor', path: 'test' }],
  },
  mapbox: {
    slug: 'mapbox',
    apiPath: 'integracao/mapbox',
    title: 'Configurações MapBox',
    singularTitle: 'Configuração MapBox',
    columns: [
      { key: 'username', label: 'Utilizador' },
      { key: 'latitude', label: 'Latitude' },
      { key: 'longitude', label: 'Longitude' },
      { key: 'active', label: 'Ativo' },
    ],
    fields: [
      { name: 'username', label: 'Utilizador', type: 'text', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true },
      {
        name: 'access_token',
        label: 'Access Token',
        type: 'text',
        required: true,
      },
      { name: 'latitude', label: 'Latitude', type: 'number', required: true },
      { name: 'longitude', label: 'Longitude', type: 'number', required: true },
      { name: 'active', label: 'Ativo', type: 'checkbox' },
    ],
    searchable: false,
  },
  mqtt: {
    slug: 'mqtt',
    apiPath: 'integracao/mqtt',
    title: 'Servidores MQTT',
    singularTitle: 'Servidor MQTT',
    columns: [
      { key: 'host_mqtt', label: 'Host MQTT' },
      { key: 'host_socket', label: 'Host WebSocket' },
      { key: 'client_id', label: 'Client ID' },
      { key: 'active', label: 'Ativo' },
      { key: 'default', label: 'Padrão' },
    ],
    fields: [
      { name: 'host_mqtt', label: 'Host MQTT', type: 'text', required: true },
      { name: 'port_mqtt', label: 'Porta MQTT', type: 'number', required: true },
      {
        name: 'host_socket',
        label: 'Host WebSocket',
        type: 'text',
        required: true,
      },
      {
        name: 'port_socket',
        label: 'Porta WebSocket',
        type: 'number',
        required: true,
      },
      { name: 'client_id', label: 'Client ID', type: 'text', required: true },
      { name: 'username', label: 'Utilizador', type: 'text', required: true },
      { name: 'password', label: 'Password', type: 'password', required: true },
      { name: 'safe', label: 'Conexão segura', type: 'checkbox' },
      { name: 'active', label: 'Ativo', type: 'checkbox' },
      { name: 'default', label: 'Servidor padrão', type: 'checkbox' },
    ],
    searchable: true,
    testActions: [
      { label: 'Testar MQTT', path: 'test/mqtt' },
      { label: 'Testar WebSocket', path: 'test/ws' },
    ],
  },
  sms: {
    slug: 'sms',
    apiPath: 'integracao/sendSMS',
    title: 'Servidores de SMS',
    singularTitle: 'Servidor de SMS',
    columns: [
      { key: 'accountSID', label: 'Account SID' },
      { key: 'numberPhone', label: 'Número' },
      { key: 'active', label: 'Ativo' },
    ],
    fields: [
      { name: 'accountSID', label: 'Account SID', type: 'text', required: true },
      { name: 'authToken', label: 'Auth Token', type: 'password', required: true },
      {
        name: 'numberPhone',
        label: 'Número de telefone',
        type: 'text',
        required: true,
      },
      { name: 'active', label: 'Ativo', type: 'checkbox' },
    ],
    searchable: false,
    smsTestDialog: true,
  },
};

export function getResource(slug: string): ResourceConfig | undefined {
  return resources[slug];
}
