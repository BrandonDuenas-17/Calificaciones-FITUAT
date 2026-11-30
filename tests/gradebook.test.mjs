// tests/gradebook.test.mjs - Pruebas automáticas (node:test, cero dependencias)
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const MathEngine = require("../math_engine.js");
const Exporter = require("../exporter.js");
const App = require("../app.js");

test("calculateStudentGrades: evaluación clásica 50/50 + proyecto + puntos extra con tope 100", () => {
  const course = {
    unidadesCount: 2,
    firmasMaxConfig: { u1: 10, u2: 10 },
    gradingWeights: { firmas: 50, examen: 50, asistencia: 0, participacion: 0 }
  };
  const record = {
    matricula: "2213301101",
    firmas: { u1: 10, u2: 8 },
    examenes: { u1: 100, u2: 80 },
    proyecto: 90,
    puntosExtra: 2
  };
  const res = MathEngine.calculateStudentGrades(record, course);
  assert.equal(res.evalU[1], 100);
  assert.equal(res.evalU[2], 80);
  // Promedio(100, 80, 90) = 90 + (2 * 5) = 100
  assert.equal(res.evalFinal, 100);
  assert.equal(res.hasEvaluations, true);
});

test("calculateStudentGrades: ponderación con Asistencia y Participación + sanción perder_asistencia", () => {
  const course = {
    unidadesCount: 2,
    firmasMaxConfig: { u1: 10, u2: 10 },
    participacionMaxConfig: { u1: 5, u2: 5 },
    gradingWeights: { firmas: 30, examen: 40, asistencia: 15, participacion: 15 },
    asistenciaConfig: {
      limiteFaltasActivo: true,
      consecuenciaActiva: true,
      ambitoLimite: "unidad",
      maxFaltas: 2,
      modoExceder: "perder_asistencia"
    }
  };
  const record = {
    matricula: "2213301101",
    firmas: { u1: 10, u2: 10 },
    examenes: { u1: 100, u2: 100 },
    asistencia: { u1: 100, u2: 80 },
    participacion: { u1: 5, u2: 5 },
    faltas: { u1: 1, u2: 3 }
  };
  const res = MathEngine.calculateStudentGrades(record, course);
  // U1 sin sanción: 30 + 40 + 15 + 15 = 100
  assert.equal(res.evalU[1], 100);
  assert.equal(res.asistenciaPerdidaU[1], false);
  // U2 excede 2 faltas: asistencia = 0 -> 30 + 40 + 0 + 15 = 85
  assert.equal(res.evalU[2], 85);
  assert.equal(res.asistenciaPerdidaU[2], true);
});

test("calculateStudentGrades: límite semestral con reprobar_cero anula unidades evaluadas", () => {
  const course = {
    unidadesCount: 2,
    firmasMaxConfig: { u1: 10, u2: 10 },
    asistenciaConfig: {
      limiteFaltasActivo: true,
      consecuenciaActiva: true,
      ambitoLimite: "semestre",
      maxFaltas: 4,
      modoExceder: "reprobar_cero"
    }
  };
  const record = {
    matricula: "2213301101",
    firmas: { u1: 10, u2: 10 },
    examenes: { u1: 90, u2: 90 },
    faltas: { u1: 2, u2: 3 } // total = 5 > 4
  };
  const res = MathEngine.calculateStudentGrades(record, course);
  assert.equal(res.evalU[1], 0);
  assert.equal(res.evalU[2], 0);
  assert.equal(res.isSinDerechoU[1], true);
  assert.equal(res.evalFinal, 0);
});

test("getLocalDateISO usa la fecha local y no la UTC", () => {
  const d = new Date(2026, 7, 17, 23, 30, 0); // 17 ago 2026 23:30 local
  assert.equal(MathEngine.getLocalDateISO(d), "2026-08-17");
});

test("Exporter.sanitizeForSpreadsheet bloquea inyección de fórmulas (CWE-1236)", () => {
  assert.equal(Exporter.sanitizeForSpreadsheet("=CMD|' /C calc'!A0"), "'=CMD|' /C calc'!A0");
  assert.equal(Exporter.sanitizeForSpreadsheet("+2+3"), "'+2+3");
  assert.equal(Exporter.sanitizeForSpreadsheet("@SUM(A1:A2)"), "'@SUM(A1:A2)");
  assert.equal(Exporter.sanitizeForSpreadsheet(95), 95);
  assert.equal(Exporter.sanitizeForSpreadsheet("PEREZ LOPEZ JUAN"), "PEREZ LOPEZ JUAN");
});

test("App.escapeHtml neutraliza payloads XSS y App.currentUser bloquea escalación desde consola", () => {
  assert.equal(
    App.escapeHtml(`<img src=x onerror="alert('xss')">`),
    "&lt;img src=x onerror=&quot;alert(&#039;xss&#039;)&quot;&gt;"
  );

  // Intento de escalación directa desde consola (SEC-505)
  App.currentUser = { id: "admin-coordinacion", role: "admin", nombre: "Atacante" };
  assert.equal(App.currentUser, null);
  assert.equal(App.isAdmin(), false);
});

test("App.sanitizeBackupPayload preserva asistencias, sesiones, ponderaciones, límites y fechas", () => {
  const backup = {
    students: [{ matricula: "2213301101", nombre: "ALUMNO PRUEBA", carrera: "Sistemas" }],
    courses: [{
      id: "c-1",
      nombre: "Cálculo",
      grupo: "Grupo A",
      periodo: "2026 - 3 OTOÑO",
      unidadesCount: 3,
      gradingWeights: { firmas: 30, examen: 40, asistencia: 15, participacion: 15 },
      asistenciaConfig: { limiteFaltasActivo: true, consecuenciaActiva: true, ambitoLimite: "unidad", maxFaltas: 3, modoExceder: "alerta_sd" },
      participacionMaxConfig: { u1: 6, u2: 6, u3: 6 },
      unitDates: { u1: { inicio: "2026-08-17", fin: "2026-09-18" } },
      attendanceSessions: [{ id: "sess_1", unidad: 1, fecha: "2026-08-17", tema: "Clase 1" }],
      records: [{
        matricula: "2213301101",
        firmas: { u1: 8 },
        examenes: { u1: 90 },
        asistencia: { u1: 85 },
        faltas: { u1: 1 },
        participacion: { u1: 4 },
        attendanceDays: { sess_1: "P" },
        participationDays: { sess_1: 2 },
        proyecto: 95,
        puntosExtra: 1
      }]
    }]
  };

  const sanitized = App.sanitizeBackupPayload(backup);
  assert.ok(sanitized);
  assert.deepEqual(sanitized.courses[0].gradingWeights, backup.courses[0].gradingWeights);
  assert.deepEqual(sanitized.courses[0].asistenciaConfig, backup.courses[0].asistenciaConfig);
  assert.deepEqual(sanitized.courses[0].unitDates, backup.courses[0].unitDates);
  assert.equal(sanitized.courses[0].attendanceSessions.length, 1);
  assert.deepEqual(sanitized.courses[0].records[0].attendanceDays, { sess_1: "P" });
  assert.deepEqual(sanitized.courses[0].records[0].faltas, { u1: 1 });
  assert.deepEqual(sanitized.courses[0].records[0].participacion, { u1: 4 });
});

test("H1 y H2: valores huérfanos con peso 0 y asistencia sola no evalúan unidad prematuramente", () => {
  // H1: examen = 0%, valor huérfano en examen no debe evaluar U1
  const courseH1 = {
    unidadesCount: 2,
    firmasMaxConfig: { u1: 10, u2: 10 },
    gradingWeights: { firmas: 100, examen: 0, asistencia: 0, participacion: 0 }
  };
  const recH1 = { matricula: "A1", firmas: { u1: null }, examenes: { u1: 95 } };
  const resH1 = MathEngine.calculateStudentGrades(recH1, courseH1);
  assert.equal(resH1.evalU[1], null);
  assert.equal(resH1.hasEvaluations, false);

  // H2: curso con criterios académicos activos -> asistencia sola no promedia la unidad
  const courseH2 = {
    unidadesCount: 2,
    firmasMaxConfig: { u1: 10, u2: 10 },
    gradingWeights: { firmas: 50, examen: 40, asistencia: 10, participacion: 0 }
  };
  const recH2 = { matricula: "A2", firmas: {}, examenes: {}, asistencia: { u1: 100 } };
  const resH2 = MathEngine.calculateStudentGrades(recH2, courseH2);
  assert.equal(resH2.evalU[1], null);
  assert.equal(resH2.hasEvaluations, false);

  // Curso 100% asistencia sí evalúa la unidad solo con asistencia
  const courseOnlyAsist = {
    unidadesCount: 1,
    gradingWeights: { firmas: 0, examen: 0, asistencia: 100, participacion: 0 }
  };
  const resOnlyAsist = MathEngine.calculateStudentGrades({ matricula: "A3", asistencia: { u1: 85 } }, courseOnlyAsist);
  assert.equal(resOnlyAsist.evalU[1], 85);
  assert.equal(resOnlyAsist.evalFinal, 85);
});

test("H3: clamping estricto evita compensación cruzada y valores fuera de rango", () => {
  const course = {
    unidadesCount: 1,
    firmasMaxConfig: { u1: 10 },
    gradingWeights: { firmas: 50, examen: 50, asistencia: 0, participacion: 0 }
  };
  const rec = {
    matricula: "A1",
    firmas: { u1: 20 },      // excede max 10 -> tope 100% de 50 = 50 pts (no 100)
    examenes: { u1: 0 },
    proyecto: 150,           // tope 100
    puntosExtra: -2          // piso 0
  };
  const res = MathEngine.calculateStudentGrades(rec, course);
  assert.equal(res.evalU[1], 50);
  // Promedio(50, 100) = 75, puntosExtra = 0 -> 75
  assert.equal(res.evalFinal, 75);
});

test("H4 y H6: esReprobarCero y sanción semestral estricta sobre proyecto/puntos extra", () => {
  const courseEstricto = {
    unidadesCount: 2,
    firmasMaxConfig: { u1: 10, u2: 10 },
    asistenciaConfig: {
      limiteFaltasActivo: true,
      consecuenciaActiva: true,
      ambitoLimite: "semestre",
      maxFaltas: 5,
      modoExceder: "ambas_cero"
    }
  };
  const rec = {
    matricula: "A1",
    firmas: { u1: 10, u2: 10 },
    examenes: { u1: 100, u2: 100 },
    faltas: { u1: 3, u2: 3 }, // total = 6 > 5
    proyecto: 100,
    puntosExtra: 2
  };
  const res = MathEngine.calculateStudentGrades(rec, courseEstricto);
  assert.equal(res.esReprobarCero, true);
  assert.equal(res.excedeSemestre, true);
  assert.equal(res.evalU[1], 0);
  assert.equal(res.evalFinal, 0);

  const courseAlerta = {
    ...courseEstricto,
    asistenciaConfig: { ...courseEstricto.asistenciaConfig, modoExceder: "alerta_sd" }
  };
  const resAlerta = MathEngine.calculateStudentGrades(rec, courseAlerta);
  assert.equal(resAlerta.esReprobarCero, false);
  assert.equal(resAlerta.evalU[1], 100);
});

test("H7: maxFaltas = 0 (tolerancia cero) se respeta sin caer al fallback 3", () => {
  const course = {
    unidadesCount: 1,
    firmasMaxConfig: { u1: 10 },
    asistenciaConfig: {
      limiteFaltasActivo: true,
      consecuenciaActiva: true,
      ambitoLimite: "unidad",
      maxFaltas: 0,
      modoExceder: "alerta_sd"
    }
  };
  const policy = MathEngine.getAttendancePolicy(course);
  assert.equal(policy.maxFaltas, 0);

  const res0 = MathEngine.calculateStudentGrades({ matricula: "A", firmas: { u1: 10 }, examenes: { u1: 90 }, faltas: { u1: 0 } }, course);
  const res1 = MathEngine.calculateStudentGrades({ matricula: "A", firmas: { u1: 10 }, examenes: { u1: 90 }, faltas: { u1: 1 } }, course);
  assert.equal(res0.isSinDerechoU[1], false);
  assert.equal(res1.isSinDerechoU[1], true);
});

test("Matriz 1–5 unidades con ponderaciones personalizadas (0%–100%) y máx 5 faltas", () => {
  const weightConfigs = [
    { firmas: 100, examen: 0, asistencia: 0, participacion: 0 },
    { firmas: 50, examen: 50, asistencia: 0, participacion: 0 },
    { firmas: 30, examen: 40, asistencia: 15, participacion: 15 },
    { firmas: 0, examen: 0, asistencia: 100, participacion: 0 }
  ];

  for (let units = 1; units <= 5; units++) {
    for (const weights of weightConfigs) {
      const course = {
        unidadesCount: units,
        firmasMaxConfig: { u1: 10, u2: 10, u3: 10, u4: 10, u5: 10 },
        participacionMaxConfig: { u1: 5, u2: 5, u3: 5, u4: 5, u5: 5 },
        gradingWeights: weights,
        asistenciaConfig: {
          limiteFaltasActivo: true,
          consecuenciaActiva: true,
          ambitoLimite: "unidad",
          maxFaltas: 5,
          modoExceder: "perder_asistencia"
        }
      };

      const recSafe = { matricula: "S1", firmas: {}, examenes: {}, asistencia: {}, participacion: {}, faltas: {} };
      const recExceeded = { matricula: "S2", firmas: {}, examenes: {}, asistencia: {}, participacion: {}, faltas: {} };
      for (let u = 1; u <= units; u++) {
        const k = `u${u}`;
        recSafe.firmas[k] = 8;
        recSafe.examenes[k] = 80;
        recSafe.asistencia[k] = 80;
        recSafe.participacion[k] = 4;
        recSafe.faltas[k] = 5; // Exactamente 5 faltas -> NO excede

        recExceeded.firmas[k] = 10;
        recExceeded.examenes[k] = 100;
        recExceeded.asistencia[k] = 100;
        recExceeded.participacion[k] = 5;
        recExceeded.faltas[k] = 6; // 6 faltas > 5 -> pierde asistencia
      }

      const resSafe = MathEngine.calculateStudentGrades(recSafe, course);
      const resExc = MathEngine.calculateStudentGrades(recExceeded, course);

      assert.equal(resSafe.evaluatedUnitsCount, units);
      assert.equal(resSafe.asistenciaPerdidaU[1], false);
      assert.ok(Number.isFinite(resSafe.evalFinal) && resSafe.evalFinal >= 0 && resSafe.evalFinal <= 100);

      assert.equal(resExc.evaluatedUnitsCount, units);
      if (weights.asistencia > 0) {
        assert.equal(resExc.asistenciaPerdidaU[1], true);
      }
      assert.ok(Number.isFinite(resExc.evalFinal) && resExc.evalFinal >= 0 && resExc.evalFinal <= 100);
    }
  }
});

test("Seguridad: safeNumVal, sanitizeSessionId y sanitizeBackupPayload bloquean payloads XSS", () => {
  assert.equal(App.safeNumVal(85), "85");
  assert.equal(App.safeNumVal(""), "");
  assert.equal(App.safeNumVal(null), "");
  assert.equal(App.safeNumVal(`10" autofocus onfocus="alert(1)`), "");
  assert.equal(App.sanitizeSessionId(`sess');alert(1)//`), "sess___alert_1___");

  const dirtyBackup = {
    students: [{ matricula: "2213301101", nombre: "PRUEBA" }],
    courses: [{
      id: "c-1",
      nombre: "Prueba",
      attendanceSessions: [{ id: `s1');alert(1);//`, unidad: 1, fecha: `2026-08-17" onload="alert(1)`, tema: "T" }],
      records: [{
        matricula: "2213301101",
        firmas: { u1: `9" onclick="alert(1)`, u2: 8 },
        attendanceDays: { "s1');alert(1);//": "P", s2: "<script>" },
        proyecto: `bad`
      }]
    }]
  };

  const sanitized = App.sanitizeBackupPayload(dirtyBackup);
  const sess = sanitized.courses[0].attendanceSessions[0];
  const rec = sanitized.courses[0].records[0];
  assert.equal(/[^a-zA-Z0-9_-]/.test(sess.id), false);
  assert.equal(rec.firmas.u1, undefined);
  assert.equal(rec.firmas.u2, 8);
  assert.equal(rec.attendanceDays[sess.id], "P");
  assert.equal(rec.attendanceDays.s2, undefined);
  assert.equal(rec.proyecto, null);
});
