import { describe, expect, it } from 'vitest';
import { formaterDuree } from '../src/kata.js';

// Les tests décrivent ce qui est attendu. Ne les modifie pas : fais-les passer.
// Commence par le premier « describe », puis passe au suivant.

describe('Étape 1 · Moins d’une heure', () => {
  it('affiche les minutes', () => {
    expect(formaterDuree(45)).toBe('45 min');
  });
});

describe('Étape 2 · Heures pile', () => {
  it('affiche les heures sans minutes', () => {
    expect(formaterDuree(60)).toBe('1 h');
    expect(formaterDuree(180)).toBe('3 h');
  });
});

describe('Étape 3 · Heures et minutes', () => {
  it('affiche les heures puis les minutes', () => {
    expect(formaterDuree(90)).toBe('1 h 30');
  });

  it('écrit toujours les minutes sur deux chiffres', () => {
    expect(formaterDuree(65)).toBe('1 h 05');
  });
});

describe('Étape 4 · Durées impossibles', () => {
  it('refuse une durée nulle ou négative', () => {
    expect(() => formaterDuree(0)).toThrow(RangeError);
    expect(() => formaterDuree(-10)).toThrow(RangeError);
  });

  it('refuse une durée qui n’est pas un nombre entier', () => {
    expect(() => formaterDuree(12.5)).toThrow(RangeError);
  });
});
