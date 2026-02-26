import React, { useRef } from 'react';
import { ParamEditor, type Model, type Param } from './ParamEditor';

const params: Param[] = [
  { id: 1, name: 'Назначение', type: 'string' },
  { id: 2, name: 'Длина', type: 'string' },
];

const model: Model = {
  paramValues: [
    { paramId: 1, value: 'повседневное' },
    { paramId: 2, value: 'макси' },
  ],
  colors: [],
};

export default function App() {
  const editorRef = useRef<ParamEditor>(null);

  const handleGetModel = () => {
    const m = editorRef.current?.getModel();
    if (m) {
      console.log('getModel():', m);
      alert(JSON.stringify(m, null, 2));
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Редактор параметров</h1>
      <ParamEditor ref={editorRef} params={params} model={model} />
      <button type="button" onClick={handleGetModel} style={{ marginTop: '1rem' }}>
        Получить модель (getModel())
      </button>
    </div>
  );
}
