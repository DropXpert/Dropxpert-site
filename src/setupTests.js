// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

jest.mock('ogl', () => ({
  Renderer: jest.fn(),
  Program: jest.fn(),
  Mesh: jest.fn(),
  Color: jest.fn(() => ({ r: 0, g: 0, b: 0 })),
  Triangle: jest.fn(),
}));

jest.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    create: jest.fn(() => ({ kill: jest.fn() })),
    registerPlugin: jest.fn(),
  },
}));

jest.mock('gsap/SplitText', () => ({
  SplitText: jest.fn(() => ({
    chars: [],
    words: [],
    lines: [],
    revert: jest.fn(),
  })),
}));

jest.mock('@gsap/react', () => ({
  useGSAP: (callback) => callback(),
}));

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = MockIntersectionObserver;
