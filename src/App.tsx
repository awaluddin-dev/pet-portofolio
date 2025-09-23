import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import type { Mesh } from 'three';
import { OrbitControls } from '@react-three/drei';

function useKeyboard() {
  const keyMap: any = useRef({});

  useEffect(() => {
    const onDocumentKey = (e: any) => {
      keyMap.current[e.code] = e.type === 'keydown';
    };

    document.addEventListener('keydown', onDocumentKey);
    document.addEventListener('keyup', onDocumentKey);
    return () => {
      document.removeEventListener('keydown', onDocumentKey);
      document.removeEventListener('keyup', onDocumentKey);
    };
  }, []);

  return keyMap.current;
}

function AnimatedBox() {
  const boxRef = useRef<Mesh>(null);
  const keys = useKeyboard();

  useFrame((state, delta) => {
    const meshPosition = boxRef.current!.position;
    const speed = 5;
    if (keys['KeyW'] || keys['ArrowUp'])
      boxRef.current!.position.z -= speed * delta;
    if (keys['KeyS'] || keys['ArrowDown'])
      boxRef.current!.position.z += speed * delta;
    if (keys['KeyA'] || keys['ArrowLeft'])
      boxRef.current!.position.x -= speed * delta;
    if (keys['KeyD'] || keys['ArrowRight'])
      boxRef.current!.position.x += speed * delta;
    if (keys['KeyZ']) boxRef.current!.position.y += speed * delta;
    if (keys['KeyX']) boxRef.current!.position.y -= speed * delta;

    // Set the camera position to be behind and above the mesh
    state.camera.position.x = meshPosition.x + 2; // Follow on X axis
    state.camera.position.y = meshPosition.y + 2; // Follow on Y axis, with an offset of 2 units up
    state.camera.position.z = meshPosition.z + 2; // Follow on Z axis, with an offset of 5 units behind

    // Ensure the camera looks at the mesh
    state.camera.lookAt(meshPosition.x, meshPosition.y, meshPosition.z);

    // Update the camera's internal matrices
    state.camera.updateMatrixWorld();
  });

  return (
    <mesh ref={boxRef}>
      <boxGeometry args={[1, 1, 1]} />
      <meshToonMaterial color={'#4c6b94'} />
    </mesh>
  );
}

function App() {
  return (
    <div className='h-screen w-screen'>
      <Canvas className='bg-library-brown-100'>
        {/* <FirstPersonControls /> */}
        <gridHelper args={[10, 10]} position={[0, -0.5, 0]} />
        <OrbitControls />
        <AnimatedBox />
        <directionalLight position={[2, 5, 1]} intensity={1} />
      </Canvas>
    </div>
  );
}

export default App;
