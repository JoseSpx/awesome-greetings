import { describe, it, expect, beforeEach } from 'vitest';
import { getAwesomeGreeting } from '../index.js';

describe('getAwesomeGreeting', () => {
  it('should return a greeting with default polite type', () => {
    const result = getAwesomeGreeting();
    expect(result).toBeDefined();
    expect(typeof result).toBe('string');
  });

  it('should return a greeting without name when name is not provided', () => {
    const result = getAwesomeGreeting({ type: 'polite' });
    expect(result).not.toContain('{awesome-name}');
  });

  it('should return a greeting with name when name is provided', () => {
    const result = getAwesomeGreeting({ name: 'Alice' });
    expect(result).toContain('Alice');
    expect(result).not.toContain('{awesome-name}');
  });

  it('should use custom greeting type', () => {
    const result = getAwesomeGreeting({ type: 'friendly', name: 'Bob' });
    expect(result).toContain('Bob');
  });

  it('should fall back to polite type for invalid type', () => {
    const result = getAwesomeGreeting({ type: 'invalid' });
    expect(result).toBeDefined();
  });

  it('should handle empty name string', () => {
    const result = getAwesomeGreeting({ type: 'polite', name: '' });
    expect(result).not.toContain('{awesome-name}');
  });

  it('should return consistent structure for multiple calls', () => {
    const result1 = getAwesomeGreeting({ name: 'Charlie' });
    const result2 = getAwesomeGreeting({ name: 'Charlie' });
    expect(typeof result1).toBe(typeof result2);
    expect(result1).toContain('Charlie');
    expect(result2).toContain('Charlie');
  });
});