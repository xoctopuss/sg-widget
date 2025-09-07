import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'

export default function App() {
  return (
    <div
      className="gradient-wrap fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        background: '#ffffff',
        overflow: 'hidden',
      }}
      onWheel={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <ShaderGradientCanvas
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        pixelDensity={1.4}  // из пресета
        fov={45}            // из пресета
      >
        <ShaderGradient
          /* === твой пресет (без изменений) === */
          animate="on"
          type="waterPlane"
          shader="defaults"
          wireframe={false}

          color1="#ffdbd1"
          color2="#f3cec5"
          color3="#e2ccb9"

          positionX={-1.4}
          positionY={0}
          positionZ={0}
          rotationX={0}
          rotationY={10}
          rotationZ={50}

          uAmplitude={0}
          uDensity={1.5}
          uFrequency={5.5}
          uSpeed={0.4}
          uStrength={2}
          uTime={0}

          reflection={0.5}
          grain="on"
          lightType="3d"
          brightness={1.2}
          envPreset="lobby"

          cAzimuthAngle={180}
          cPolarAngle={90}
          cDistance={3.6}
          cameraZoom={1}

          /* оси/гизмо скрыты по умолчанию в нашем сетапе */
        />
      </ShaderGradientCanvas>
    </div>
  )
}
