/**
 * Permiso de alarmas exactas de Android («Alarmas y recordatorios»).
 *
 * expo-notifications programa alarmas exactas solo si Android lo permite; si no, las deja
 * inexactas y el ahorro de energía (Doze) puede retrasarlas. Desde Android 14 ese permiso
 * (SCHEDULE_EXACT_ALARM) viene denegado al instalar y el paciente debe concederlo en los ajustes.
 * Este servicio no importa código nativo para poder probarse; la instancia real está en
 * `exact-alarm-native.ts`.
 */
export interface ExactAlarmNativeModule {
  canScheduleExactAlarms(): boolean;
  openExactAlarmSettings(): Promise<void>;
}

export interface ExactAlarmService {
  /** true si el sistema permite alarmas exactas (o si no aplica: iOS, Android 11 o anterior). */
  allowed(): boolean;
  /** Abre la pantalla «Alarmas y recordatorios» de QuimioCare. */
  openSettings(): Promise<void>;
  /**
   * Devuelve true una sola vez cuando el permiso pasó de denegado a concedido desde la consulta
   * anterior. La primera llamada solo fija la línea base.
   */
  consumeGrant(): boolean;
}

export function createExactAlarmService(native: ExactAlarmNativeModule | null): ExactAlarmService {
  let last: boolean | null = null;
  const allowed = () => {
    if (!native) return true;
    try {
      return native.canScheduleExactAlarms();
    } catch {
      return true;
    }
  };
  return {
    allowed,
    async openSettings() {
      if (native) await native.openExactAlarmSettings();
    },
    consumeGrant() {
      const current = allowed();
      const granted = last === false && current;
      last = current;
      return granted;
    },
  };
}
