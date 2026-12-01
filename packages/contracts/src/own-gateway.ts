// Own, versioned addition. Generated upstream declarations remain unchanged.
import type * as Upstream from './generated-gateway.js';
type MedicationBinding = { medicamento_paciente_id?: string | null };
// Enmienda del 01-12-2026: respaldo local a 30 s (el original fija 120).
type FastBackup = { respaldo_segundos: 30 };
export type GatewayConfiguracionRecordatorio = Upstream.GatewayConfiguracionRecordatorio &
  MedicationBinding;
export type GatewayCrearRecordatorio = Upstream.GatewayCrearRecordatorio & MedicationBinding;
export type GatewayReemplazarRecordatorio = Upstream.GatewayReemplazarRecordatorio &
  MedicationBinding;
export type GatewayRecordatorio = Omit<Upstream.GatewayRecordatorio, 'respaldo_segundos'> &
  FastBackup &
  MedicationBinding;
export type GatewayRecordatorioEnvelope = Omit<
  Upstream.GatewayRecordatorioEnvelope,
  'recordatorio'
> & { recordatorio: GatewayRecordatorio };
export type GatewayAgenda = Omit<Upstream.GatewayAgenda, 'recordatorios' | 'politica'> & {
  recordatorios: GatewayRecordatorio[];
  politica: Omit<Upstream.GatewayAgenda['politica'], 'respaldo_segundos'> & FastBackup;
};
