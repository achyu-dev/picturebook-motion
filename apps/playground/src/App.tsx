import { packageName as storyWeaverAdapter } from '@picturebook-motion/adapter-storyweaver';
import { packageName as core } from '@picturebook-motion/core';
import { packageName as reactBindings } from '@picturebook-motion/react';

const packages = [core, reactBindings, storyWeaverAdapter];

export function App() {
  return (
    <main>
      <h1>Animation rules playground</h1>
      <p>Placeholder page. Linked packages:</p>
      <ul>
        {packages.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
