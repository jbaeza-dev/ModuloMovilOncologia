/**
 * El triage anterior (A1–D) se descartó el 30-11-2026 y el enfermero guía aprobó la herramienta UKONS v3
 * el 01-12-2026: se eliminan las evaluaciones guardadas con la definición anterior, que eran solo
 * de prueba, y la vía de plan paliativo individual. La tabla de evaluaciones se conserva para las
 * de UKONS, que siguen siendo inmutables.
 */
export const TRIAGE_UKONS_SQL = `
DELETE FROM qc_orientation_snapshot;
DROP TRIGGER IF EXISTS qc_palliative_no_overwrite;
DROP TABLE IF EXISTS qc_palliative_plan_version;
`;
