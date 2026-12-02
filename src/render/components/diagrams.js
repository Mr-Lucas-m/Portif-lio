import { html } from '../html.js';

// Diagramas técnicos em HTML/CSS: leves, nítidos em qualquer tela e sem imagens
// de sistemas internos. Cada um descreve o fluxo em texto para leitores de tela.

const migrationNodes = [
  { tag: 'Origem', name: 'ERP legado', tech: 'SQL Server' },
  { tag: 'ETL', name: 'Carga em etapas', tech: 'streaming · chunks' },
  { tag: 'Destino', name: 'Schema novo', tech: 'PostgreSQL · Alembic' },
  { tag: 'Serviço', name: 'API hexagonal', tech: 'FastAPI · 51 rotas' },
  { tag: 'Interface', name: 'Telas', tech: 'React · TypeScript' },
];

const migration = () => html`
  <figure class="diagram diagram--flow" role="img"
    aria-label="Fluxo da migração: ERP legado em SQL Server, carga ETL em etapas, schema novo em PostgreSQL, API FastAPI e telas em React. Golden master confere a paridade de cálculo e uma sincronização diária liga legado e módulo novo.">
    <ol class="flow">
      ${migrationNodes.map(
        (node, i) => html`
          <li class="flow__node" style="--i: ${i}">
            <span class="flow__tag">${node.tag}</span>
            <span class="flow__name">${node.name}</span>
            <span class="flow__tech">${node.tech}</span>
          </li>
        `,
      )}
    </ol>
    <div class="flow__badges">
      <span class="badge badge--ok">Golden master · paridade de cálculo</span>
      <span class="badge">Sync diário legado ⇄ novo</span>
    </div>
  </figure>
`;

const funnelStages = ['Lead', 'Qualificação', 'Reunião', 'Cotação', 'Contratação'];
const cadenceDays = [
  { day: 'D1', tasks: 2 },
  { day: 'D2', tasks: 2 },
  { day: 'D3', tasks: 2 },
  { day: 'D5', tasks: 2 },
];

const funnel = () => html`
  <figure class="diagram diagram--funnel" role="img"
    aria-label="Funil simplificado do CRM: lead, qualificação, reunião, cotação e contratação. A cadência de contato tem 8 tarefas: WhatsApp e ligação nos dias úteis 1, 2, 3 e 5.">
    <ol class="funnel">
      ${funnelStages.map((stage, i) => html`<li class="funnel__stage" style="--i: ${i}"><span>${stage}</span></li>`)}
    </ol>
    <div class="cadence">
      <p class="cadence__label">
        Cadência em dias úteis
        <span class="cadence__keys">
          <span class="cadence__key"><i aria-hidden="true"></i>WhatsApp</span>
          <span class="cadence__key cadence__key--ring"><i aria-hidden="true"></i>ligação</span>
        </span>
      </p>
      <ol class="cadence__days">
        ${cadenceDays.map(
          ({ day, tasks }) => html`
            <li class="cadence__day">
              <span class="cadence__dots" aria-hidden="true">${Array.from({ length: tasks }, () => html`<i></i>`)}</span>
              <span>${day}</span>
            </li>
          `,
        )}
      </ol>
    </div>
  </figure>
`;

const diagrams = { migration, funnel };

export const diagram = (name) => (diagrams[name] ? diagrams[name]() : '');
