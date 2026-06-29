declare module 'react-signature-canvas' {
  import type { CanvasHTMLAttributes, ComponentType, RefAttributes } from 'react';

  interface SignatureCanvasProps {
    penColor?: string;
    canvasProps?: CanvasHTMLAttributes<HTMLCanvasElement>;
    ref?: React.Ref<SignatureCanvasHandle>;
  }

  export interface SignatureCanvasHandle {
    clear: () => void;
    isEmpty: () => boolean;
    toDataURL: () => string;
  }

  const SignatureCanvas: ComponentType<SignatureCanvasProps & RefAttributes<SignatureCanvasHandle>>;
  export default SignatureCanvas;
}
