import React from 'react';

// --- Типы из задания ---

export interface Param {
  id: number;
  name: string;
  type: 'string';
}

export interface ParamValue {
  paramId: number;
  value: string;
}

export interface Color {
  id: number;
  name: string;
}

export interface Model {
  paramValues: ParamValue[];
  colors: Color[];
}

export interface Props {
  params: Param[];
  model: Model;
}

interface State {
  /** Значения по paramId для быстрого редактирования и сохранения в getModel() */
  valuesByParamId: Record<number, string>;
}

/**
 * Редактор параметров модели.
 * Выводит все параметры из params, подставляет значения из model.paramValues.
 * getModel() возвращает полную структуру Model с актуальными значениями.
 * Расширяемость: добавление новых типов (number, select) — через тип Param и
 * рендер в ParamField по param.type.
 */
export class ParamEditor extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      valuesByParamId: this.buildValuesFromModel(props.params, props.model),
    };
  }

  private buildValuesFromModel(
    params: Param[],
    model: Model
  ): Record<number, string> {
    const map: Record<number, string> = {};
    for (const p of model.paramValues) {
      map[p.paramId] = p.value;
    }
    for (const param of params) {
      if (map[param.id] === undefined) {
        map[param.id] = '';
      }
    }
    return map;
  }

  componentDidUpdate(prevProps: Props) {
    if (
      prevProps.model !== this.props.model ||
      prevProps.params !== this.props.params
    ) {
      this.setState({
        valuesByParamId: this.buildValuesFromModel(
          this.props.params,
          this.props.model
        ),
      });
    }
  }

  private handleChange = (paramId: number, value: string) => {
    this.setState((s) => ({
      valuesByParamId: { ...s.valuesByParamId, [paramId]: value },
    }));
  };

  public getModel(): Model {
    const { params, model } = this.props;
    const paramValues: ParamValue[] = params.map((p) => ({
      paramId: p.id,
      value: this.state.valuesByParamId[p.id] ?? '',
    }));
    return {
      paramValues,
      colors: model.colors,
    };
  }

  render() {
    const { params } = this.props;
    return (
      <div className="param-editor">
        {params.map((param) => (
          <ParamField
            key={param.id}
            param={param}
            value={this.state.valuesByParamId[param.id] ?? ''}
            onChange={(value) => this.handleChange(param.id, value)}
          />
        ))}
      </div>
    );
  }
}

// --- Расширяемая обёртка по типу параметра (пока только string) ---

interface ParamFieldProps {
  param: Param;
  value: string;
  onChange: (value: string) => void;
}

function ParamField({ param, value, onChange }: ParamFieldProps) {
  switch (param.type) {
    case 'string':
      return (
        <div className="param-field">
          <label>
            <span className="param-name">{param.name.toLowerCase()}</span>
            <span className="param-separator"> : </span>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="param-input"
            />
          </label>
        </div>
      );
    default:
      return (
        <div className="param-field">
          <span className="param-name">{param.name.toLowerCase()}</span>
          <span className="param-separator"> : </span>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="param-input"
          />
        </div>
      );
  }
}
