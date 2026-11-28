// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

jest.mock('ogl', () => ({
  Renderer: function MockRenderer() {
    return { gl: null, setSize: () => {}, render: () => {} };
  },
  Program: function MockProgram() {},
  Mesh: function MockMesh() {},
  Color: function MockColor() {
    return { r: 0, g: 0, b: 0 };
  },
  Triangle: function MockTriangle() {},
}));

jest.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    create: () => ({ kill: () => {} }),
    registerPlugin: () => {},
  },
}));

jest.mock('gsap/SplitText', () => ({
  SplitText: () => ({
    chars: [],
    words: [],
    lines: [],
    revert: () => {},
  }),
}));

jest.mock('@gsap/react', () => ({
  useGSAP: (callback) => callback(),
}));

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = MockIntersectionObserver;
window.ResizeObserver = MockResizeObserver;

window.matchMedia = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => false,
});

HTMLCanvasElement.prototype.getContext = () => ({
  clearRect: () => {},
  beginPath: () => {},
  moveTo: () => {},
  lineTo: () => {},
  stroke: () => {},
});
