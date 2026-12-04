import { useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';

import { BodyText, InfoCard, SectionTitle, VisualButton } from '../../components/Visual';
import { exactAlarms } from '../../services/notifications/exact-alarm-native';
import type { ExactAlarmService } from '../../services/notifications/exact-alarm';

/**
 * Pide el permiso «Alarmas y recordatorios» de Android. Sin él los avisos se programan inexactos y
 * el ahorro de energía puede atrasarlos. Al volver de los ajustes con el permiso concedido, la
 * reconciliación reprograma los avisos (useReminderReconciliation) y esta tarjeta se oculta.
 */
export function ExactAlarmCard({
  service = exactAlarms,
}: {
  /** Para pruebas; por defecto usa el módulo nativo. */
  service?: ExactAlarmService;
}) {
  const [allowed, setAllowed] = useState(() => service.allowed());

  useEffect(() => {
    setAllowed(service.allowed());
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') setAllowed(service.allowed());
    });
    return () => subscription.remove();
  }, [service]);

  if (Platform.OS !== 'android' || allowed) return null;
  return (
    <InfoCard>
      <SectionTitle>Para que tus avisos suenen a la hora exacta</SectionTitle>
      <BodyText>
        Tu teléfono puede atrasar los avisos para ahorrar batería. Permite «Alarmas y recordatorios»
        para QuimioCare y vuelve a la app.
      </BodyText>
      <VisualButton
        label="Permitir alarmas exactas"
        secondary
        onPress={() => {
          // Si el sistema no puede abrir los ajustes, la tarjeta sigue visible para reintentar.
          service.openSettings().catch(() => undefined);
        }}
      />
    </InfoCard>
  );
}
