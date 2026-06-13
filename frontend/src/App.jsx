import { PipelineToolbar } from './components/toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './components/submit';

function App() {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <PipelineUI />
      <PipelineToolbar />
      <SubmitButton />
    </div>
  );
}

export default App;
