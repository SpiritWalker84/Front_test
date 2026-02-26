import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ParamEditor, type Param, type Model } from './ParamEditor';

function createDefaultData() {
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

  return { params, model };
}

describe('ParamEditor', () => {
  it('renders inputs for all params', () => {
    const { params, model } = createDefaultData();
    render(<ParamEditor params={params} model={model} />);

    // Должно быть столько же полей ввода, сколько параметров
    const inputs = screen.getAllByRole('textbox');
    expect(inputs).toHaveLength(params.length);

    // Подписи параметров должны присутствовать (в нижнем регистре)
    expect(screen.getByText('назначение')).toBeInTheDocument();
    expect(screen.getByText('длина')).toBeInTheDocument();
  });

  it('initializes values from model.paramValues', () => {
    const { params, model } = createDefaultData();
    render(<ParamEditor params={params} model={model} />);

    // Значения из model должны быть в инпутах
    expect(screen.getByDisplayValue('повседневное')).toBeInTheDocument();
    expect(screen.getByDisplayValue('макси')).toBeInTheDocument();
  });

  it('getModel() returns updated values after change', () => {
    const { params, model } = createDefaultData();
    const ref = React.createRef<ParamEditor>();

    render(<ParamEditor ref={ref} params={params} model={model} />);

    const inputs = screen.getAllByRole('textbox');
    const firstInput = inputs[0];

    fireEvent.change(firstInput, { target: { value: 'офисное' } });

    const result = ref.current?.getModel();
    expect(result).toBeDefined();
    expect(result?.paramValues).toHaveLength(params.length);

    const updated = result?.paramValues.find((p) => p.paramId === 1);
    expect(updated?.value).toBe('офисное');
  });
});

