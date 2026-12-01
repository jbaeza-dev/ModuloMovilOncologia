import { describe, expect, it } from 'vitest';
import { UKONS_GRADED_PROBLEMS } from './ukons-definition';
import { patientOptionText, UKONS_OUTCOME_TEXT, UKONS_PATIENT_PROBLEMS } from './ukons-patient';

describe('Versión para pacientes de UKONS v3 (D1)', () => {
  it('tiene los 17 problemas que se eligen por grado, en el orden del póster', () => {
    expect(UKONS_PATIENT_PROBLEMS.map((p) => p.id)).toEqual(UKONS_GRADED_PROBLEMS.map((p) => p.id));
  });

  it('ofrece una opción por cada celda distinta del póster, con el primer grado de su tramo', () => {
    for (const problem of UKONS_GRADED_PROBLEMS) {
      const patient = UKONS_PATIENT_PROBLEMS.find((p) => p.id === problem.id)!;
      // Grados 1 a 4 cuyo texto en la herramienta cambia respecto del grado anterior.
      const starts = [1, 2, 3, 4].filter(
        (g) => problem.grades[g] !== problem.grades[g - 1] || g === 1,
      );
      expect(patient.options.map((o) => o.grade)).toEqual(starts);
    }
  });

  it('cada grado de 1 a 4 se describe con la opción de su tramo', () => {
    expect(patientOptionText('dolor_toracico', 4)).toBe('Tengo dolor u opresión en el pecho.');
    expect(patientOptionText('sangrado', 3)).toMatch(/^Sangrado que no se detiene/);
    expect(patientOptionText('nauseas', 4)).toBe('Por las náuseas casi no como ni bebo.');
    expect(patientOptionText('dolor', 0)).toBeNull();
  });

  it('los textos de resultado nombran el SAMU 131 en urgencia y rojo, y Salud Responde en ámbar', () => {
    expect(UKONS_OUTCOME_TEXT.emergency.message).toMatch(/SAMU 131/);
    expect(UKONS_OUTCOME_TEXT.red.message).toMatch(/SAMU 131/);
    expect(UKONS_OUTCOME_TEXT.amber.message).toMatch(/24 horas.*600 360 7777/);
  });
});
