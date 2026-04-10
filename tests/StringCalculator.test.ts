import { describe, it, expect } from 'vitest';
import { StringCalculator } from '../src/StringCalculator';
describe('StringCalculator', () => {
 it.each([
 ['', 0],
 ['1', 1],
 ['1,2', 3],
 ['1,2,3', 6],
 ['1,2,3,4,5', 15],
 ] as [string, number][])('add("%s") retourne %d', (input, expected) => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add(input);
 // Assert
 expect(result).toBe(expected);
 });

 it('add - espaces autour des nombres sont ignores', () => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add('1, 2, 3');
 // Assert
 expect(result).toBe(6);
 });

 it('add - undefined en entree retourne 0', () => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add(undefined as any);
 // Assert
 expect(result).toBe(0);
 });

 it('add - un seul nombre avec virgule finale retourne ce nombre', () => {
 // Arrange
 const calculator = new StringCalculator();
 // Act
 const result = calculator.add('7,');
 // Assert
 expect(result).toBe(7);
 });

 it('add - nombre negatif leve une erreur', () => {
 const calculator = new StringCalculator();
 expect(() => calculator.add('1,-2,3')).toThrow(Error);
 expect(() => calculator.add('1,-2,3')).toThrow('-2');
 });

 it('add - delimiteur personnalise point-virgule', () => {
 const calculator = new StringCalculator();
 const result = calculator.add('//;\n1;2');
 expect(result).toBe(3);
 });

 it('add - delimiteur personnalise pipe', () => {
 const calculator = new StringCalculator();
 const result = calculator.add('//|\n4|5|6');
 expect(result).toBe(15);
 });
});