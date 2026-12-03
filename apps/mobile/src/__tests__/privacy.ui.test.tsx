/// <reference types="jest" />
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

type Snapshot = {
  state: string;
  user: { id: string; name: string; isDemo: boolean } | null;
  uploadAllowed: boolean;
  consentRevokedAt: string | null;
  message: string | null;
};
const listeners = new Set<() => void>();
let snapshot: Snapshot;
const fakeSession = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => snapshot,
  revokeConsent: jest.fn(async () => {
    snapshot = {
      ...snapshot,
      uploadAllowed: false,
      consentRevokedAt: '2026-12-03T18:00:00.000Z',
      state: 'terms_pending',
    };
    listeners.forEach((listener) => listener());
  }),
};
const mockData = { identitySession: fakeSession, patientId: 'paciente' };
jest.mock('../providers/LocalDataProvider', () => ({ useOptionalLocalData: () => mockData }));
jest.mock('../services/session/native-session', () => ({ registerNativePush: jest.fn() }));
jest.mock('../providers/ThemeProvider', () => ({
  useAppTheme: () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { resolveTheme } = require('../theme');
    return { theme: resolveTheme('turquoise', 'light') };
  },
}));
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  router: {
    push: (...args: unknown[]) => mockPush(...args),
    navigate: (...args: unknown[]) => mockPush(...args),
    replace: jest.fn(),
    canGoBack: () => false,
    back: jest.fn(),
  },
}));
jest.mock('expo-router/react-navigation', () => ({ useNavigationState: () => false }));

import { PrivacyScreen } from '../features/profile/PrivacyScreen';

beforeEach(() => {
  snapshot = {
    state: 'context_ready',
    user: { id: 'cuenta', name: 'Paciente', isDemo: false },
    uploadAllowed: true,
    consentRevokedAt: null,
    message: null,
  };
  listeners.clear();
  fakeSession.revokeConsent.mockClear();
  mockPush.mockClear();
});

describe('Privacidad y mis datos (A.5, Ley 21.719)', () => {
  it('muestra una sección por derecho y lleva a las pantallas que ya existen', async () => {
    await render(<PrivacyScreen />);
    for (const title of [
      'Tu consentimiento',
      'Acceso y copia de tus datos',
      'Corregir tus datos',
      'Eliminar tus datos',
    ])
      expect(screen.getByText(title)).toBeTruthy();
    expect(screen.getByText(/Ley 21\.719/)).toBeTruthy();
    expect(screen.getByText(/desinstalar QuimioCare borra todos sus datos/i)).toBeTruthy();
    await fireEvent.press(screen.getByText('Mi equipo de salud'));
    expect(mockPush).toHaveBeenCalledWith('/perfil/equipo');
  });

  it('pide confirmar antes de revocar y no revoca si el paciente cancela', async () => {
    await render(<PrivacyScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Revocar mi consentimiento' }));
    expect(screen.getByText(/los envíos a tu equipo de salud se detendrán/i)).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar' }));
    expect(fakeSession.revokeConsent).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Sí, revocar' })).toBeNull();
  });

  it('al confirmar revoca y ofrece volver a aceptar los términos', async () => {
    await render(<PrivacyScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Revocar mi consentimiento' }));
    await act(async () => {
      fireEvent.press(screen.getByRole('button', { name: 'Sí, revocar' }));
    });
    expect(fakeSession.revokeConsent).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Revocaste tu consentimiento el/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Revocar mi consentimiento' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Volver a aceptar los términos' }));
    expect(mockPush).toHaveBeenCalledWith('/perfil/consentimientos');
  });
});
