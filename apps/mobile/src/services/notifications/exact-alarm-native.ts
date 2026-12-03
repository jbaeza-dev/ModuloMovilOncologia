import { requireOptionalNativeModule } from 'expo';

import { createExactAlarmService, type ExactAlarmNativeModule } from './exact-alarm';

/** Módulo local `modules/exact-alarm` (solo Android); en iOS y en pruebas no existe. */
export const exactAlarms = createExactAlarmService(
  requireOptionalNativeModule<ExactAlarmNativeModule>('ExactAlarm'),
);

// Línea base al iniciar la app: así se detecta una sola vez cuándo el paciente concede el permiso,
// aunque los efectos de React se vuelvan a montar.
exactAlarms.consumeGrant();
