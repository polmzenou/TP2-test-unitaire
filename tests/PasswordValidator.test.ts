import { describe, it, expect } from 'vitest';
import { PasswordValidator } from '../src/PasswordValidator';

describe('PasswordValidator', () => {
 it.each([
 ['Abcdefg1!'],
 ['MonMotDePasse9@'],
 ['P4ssw0rdOk#'],
 ] as [string][])('validate("%s") retourne isValid=true', (password) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(true);
 expect(result.errors).toHaveLength(0);
 });

 it.each([
 ['Ab1'],
 ['Abcdef1'],
 ['A1bcdef'],
 ] as [string][])('validate - trop court: "%s" retourne false', (password) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(false);
 expect(result.errors.some((e) => e.includes('8 caracteres'))).toBe(true);
 });

 it.each([
 ['abcdefg1'],
 ['motdepasse9'],
 ['password1'],
 ] as [string][])('validate - pas de majuscule: "%s" retourne false', (password) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(false);
 expect(result.errors.some((e) => e.includes('majuscule'))).toBe(true);
 });

 it.each([
 ['ABCDEFG1'],
 ['MOTDEPASSE9'],
 ['PASSWORD1'],
 ] as [string][])('validate - pas de minuscule: "%s" retourne false', (password) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(false);
 expect(result.errors.some((e) => e.includes('minuscule'))).toBe(true);
 });

 it.each([
 ['Abcdefgh'],
 ['MonMotDePasse'],
 ['PasswordOk'],
 ] as [string][])('validate - pas de chiffre: "%s" retourne false', (password) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(false);
 expect(result.errors.some((e) => e.includes('chiffre'))).toBe(true);
 });

 it.each([
 ['Abcdefg1'],
 ['MonMotDePasse9'],
 ['P4ssw0rdOk'],
 ] as [string][])('validate - pas de caractere special: "%s" retourne false', (password) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(false);
 expect(result.errors.some((e) => e.includes('caractere special'))).toBe(true);
 });

 it.each([
 ['', false],
 ['Abcdefg1!', true],
 ['12345678', false],
 ['ABCDEFG1', false],
 ['Aaaaaaaaaaaaaaa1$', true],
 ] as [string, boolean][])('validate - cas limite "%s" => %s', (password, expected) => {
 const validator = new PasswordValidator();
 const result = validator.validate(password);
 expect(result.isValid).toBe(expected);
 });

 it('validate - trop court, pas de chiffre et pas de caractere special retourne les erreurs', () => {
 const validator = new PasswordValidator();
 const result = validator.validate('Abcde');
 expect(result.isValid).toBe(false);
 expect(result.errors).toHaveLength(3);
 expect(result.errors.some((e) => e.includes('8 caracteres'))).toBe(true);
 expect(result.errors.some((e) => e.includes('chiffre'))).toBe(true);
 expect(result.errors.some((e) => e.includes('caractere special'))).toBe(true);
 });
});
