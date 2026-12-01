export * from './documents.js';
export * from './execution-specs.js';
export * from './validation.js';
export * from './education.js';
export * from './generated-clinical.js';
export * from './generated-ai.js';
export * from './generated-gateway.js';
export * from './generated-demo.js';
export { fixtures, fixtureImageUrl } from './fixtures.js';

export { getPreparationExecutionDoc } from './execution-specs.js';

export type {
  GatewayConfiguracionRecordatorio,
  GatewayCrearRecordatorio,
  GatewayReemplazarRecordatorio,
  GatewayRecordatorio,
  GatewayRecordatorioEnvelope,
  GatewayAgenda,
} from './own-gateway.js';
export type { ClinicalListaSignosVitalesResponse } from './own-clinical.js';
export {
  VITALS_HISTORY_DEFAULT_LIMIT,
  VITALS_HISTORY_MAX_LIMIT,
  VITALS_HISTORY_PATH,
} from './vitals-history.js';
