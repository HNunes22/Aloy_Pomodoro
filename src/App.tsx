import './styles/themes.css';
import './styles/global.css';

import { Container } from './components/Container';
import { Timer, Zap } from 'lucide-react';
import { Heading } from './components/Heading';

export function App() {
  return (
    <>
      <Container>
        <Heading>
          <Zap></Zap>
        </Heading>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat sint
        repellendus qui aut repellat fugit doloremque fuga omnis ipsam? Illo,
        laboriosam. Magnam aliquid nam asperiores blanditiis tempora facere
        ducimus nobis.
      </Container>

      <Container>
        <Heading>
          <Timer></Timer>
        </Heading>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim culpa
        atque numquam velit id eveniet praesentium! Labore commodi nesciunt est,
        vitae, optio dolore obcaecati voluptates dolorum corrupti maxime impedit
        qui.
      </Container>
    </>
  );
}
