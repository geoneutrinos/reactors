import { memoize } from 'lodash';
import bins from "./bins"

export enum MassOrdering {
    Inverted = "IO",
    Normal = "NO",
}


interface VariableOscillationParams {
  s2t12Normal: number
  s2t12NormalMin: number
  s2t12NormalMax: number
  s2t12Inverted: number
  s2t12InvertedMin: number
  s2t12InvertedMax: number
  dmsq21Normal: number
  dmsq21Inverted: number
  s2t13Normal: number
  s2t13NormalMin: number
  s2t13NormalMax: number
  s2t13Inverted: number
  s2t13InvertedMin: number
  s2t13InvertedMax: number
  dmsq31Normal: number
  dmsq32Inverted: number
}
interface DerivedOscillationParams {
  dmsq32Normal: number
  dmsq31Inverted: number
  c4t13Normal: number
  c4t13Inverted: number
  s22t13Normal:number
  s22t13Inverted:number
  averageSurvivalProbabilityNormal: number
  averageSurvivalProbabilityNormalMax: number
  averageSurvivalProbabilityNormalMin: number
  averageSurvivalProbabilityInverted: number
  averageSurvivalProbabilityInvertedMax: number
  averageSurvivalProbabilityInvertedMin: number
  averageSurvivalProbability: number
}
interface OscillationFunctions {
  normalNeutrinoFlavor: (Ev: number, dist: number) => number;
  normalNeutrinoOscillationSpectrum: (dist: number) => Float64Array;
  invertedNeutrinoFlavor: (Ev: number, dist: number) => number;
  invertedNeutrinoOscillationSpectrum: (dist: number) => Float64Array;
  neutrinoOscillationSpectrum: (dist: number) => Float64Array;
}
interface OscillationConfig {
  massOrdering: MassOrdering
}
type OscillationParams = VariableOscillationParams & DerivedOscillationParams;
export type Oscillation = OscillationParams & OscillationFunctions & OscillationConfig;

export let oscillation: Oscillation = {
  s2t12Normal: 0,
  s2t12NormalMin: 0,
  s2t12NormalMax: 0,
  s2t12Inverted: 0,
  s2t12InvertedMin: 0,
  s2t12InvertedMax: 0,
  dmsq21Normal: 0,
  dmsq21Inverted: 0,
  s2t13Normal: 0,
  s2t13NormalMin: 0,
  s2t13NormalMax: 0,
  s2t13Inverted: 0,
  s2t13InvertedMin: 0,
  s2t13InvertedMax: 0,
  dmsq32Normal: 0,
  dmsq32Inverted: 0,

  dmsq31Normal: 0,
  dmsq31Inverted: 0,

  c4t13Normal: 0,
  c4t13Inverted: 0,

  s22t13Normal:0,
  s22t13Inverted:0,

  averageSurvivalProbabilityNormal: 0,
  averageSurvivalProbabilityNormalMax: 0,
  averageSurvivalProbabilityNormalMin: 0,
  averageSurvivalProbabilityInverted: 0,
  averageSurvivalProbabilityInvertedMax: 0,
  averageSurvivalProbabilityInvertedMin: 0,
  averageSurvivalProbability: 0,

  // empty functions
  normalNeutrinoFlavor: (_Ev, _dist) => 0,
  normalNeutrinoOscillationSpectrum: (_dist) => new Float64Array(),
  invertedNeutrinoFlavor: (_Ev, _dist) => 0,
  invertedNeutrinoOscillationSpectrum: (_dist) => new Float64Array(),
  neutrinoOscillationSpectrum: (_dist) => new Float64Array(),

  // Config things
  massOrdering: MassOrdering.Normal
}

const defaultOscillationParams: VariableOscillationParams = {
  s2t12Normal: 0.3033,
  s2t12NormalMin: 0.2977,
  s2t12NormalMax: 0.3090,
  s2t12Inverted: 0.3033,
  s2t12InvertedMin: 0.2977,
  s2t12InvertedMax: 0.3090,
  dmsq21Normal: 7.42e-5,
  dmsq21Inverted: 7.42e-5,
  s2t13Normal:  0.02212,
  s2t13NormalMin:  0.02157,
  s2t13NormalMax:  0.02266,
  s2t13Inverted: 0.02231,
  s2t13InvertedMin: 0.02171,
  s2t13InvertedMax: 0.02279,
  dmsq31Normal: 2.506e-3,
  dmsq32Inverted: -2.5142e-3,
}

interface OscillationParamsAction{
  arg: keyof VariableOscillationParams | keyof OscillationConfig
  value: number | MassOrdering
}

export const oscillationReducer = (state:Oscillation, action:OscillationParamsAction): Oscillation => {
  const oscillation = { ...state };
  switch (action.arg) {
    case "s2t12Normal":
      {
        let s2t12Normal = action.value as number;
        oscillation.s2t12Normal = s2t12Normal;
      }
      break;

    case "s2t12Inverted":
      {
        let s2t12Inverted = action.value as number;
        oscillation.s2t12Inverted = s2t12Inverted;
      }
      break;

    case "dmsq21Normal":
      {
        let dmsq21Normal = action.value as number;
        let { dmsq31Normal } = oscillation;
        oscillation.dmsq21Normal = dmsq21Normal;
        oscillation.dmsq32Normal = dmsq31Normal - dmsq21Normal;
      }
      break;

    case "dmsq21Inverted":
      {
        let dmsq21Inverted = action.value as number;
        let { dmsq32Inverted } = oscillation;
        oscillation.dmsq21Inverted = dmsq21Inverted;
        oscillation.dmsq31Inverted = dmsq32Inverted + dmsq21Inverted;
      }
      break;

    case "s2t13Normal":
      {
        let s2t13Normal = action.value  as number;
        oscillation.s2t13Normal = s2t13Normal;
        oscillation.c4t13Normal = (1 - s2t13Normal) ** 2;
        oscillation.s22t13Normal = 4 * s2t13Normal * (1 - s2t13Normal);
      }
      break;
    case "s2t13Inverted":
      {
        let s2t13Inverted = action.value as number;
        oscillation.s2t13Inverted = s2t13Inverted;
        oscillation.c4t13Inverted = (1 - s2t13Inverted) ** 2;
        oscillation.s22t13Inverted = 4 * s2t13Inverted * (1 - s2t13Inverted);
      }
      break;

    case "dmsq31Normal":
      {
        let dmsq31Normal = action.value as number;
        let { dmsq21Normal } = oscillation;
        oscillation.dmsq31Normal = dmsq31Normal;
        oscillation.dmsq32Normal = dmsq31Normal - dmsq21Normal;
      }
      break;

    case "dmsq32Inverted":
      {
        let dmsq32Inverted = action.value as number;
        let { dmsq21Inverted } = oscillation;
        oscillation.dmsq32Inverted = dmsq32Inverted;
        oscillation.dmsq31Inverted = dmsq32Inverted + dmsq21Inverted;
      }
      break;
    case "massOrdering":{
      let massOrdering = action.value as MassOrdering;
      oscillation.massOrdering = massOrdering;
    }
  }

  // recalc average survival probabilites
  let {
    c4t13Normal,
    s2t13Normal,
    s2t13NormalMin,
    s2t13NormalMax,
    c4t13Inverted,
    s2t13Inverted,
    s2t13InvertedMin,
    s2t13InvertedMax,
    dmsq21Normal,
    dmsq21Inverted,
    dmsq31Normal,
    dmsq32Normal,
    s22t13Normal,
    s2t12Normal,
    s2t12NormalMin,
    s2t12NormalMax,
    s2t12Inverted,
    s2t12InvertedMin,
    s2t12InvertedMax,
    dmsq31Inverted,
    dmsq32Inverted,
    s22t13Inverted,
  } = oscillation;

  oscillation.averageSurvivalProbabilityNormal =
    1 - 0.5 * ((1 - s2t13Normal) * (1 - s2t13Normal) * 4 * s2t12Normal * (1 - s2t12Normal) + 4 * s2t13Normal * (1 - s2t13Normal));
  oscillation.averageSurvivalProbabilityNormalMax =
    1 - 0.5 * ((1 - s2t13NormalMin) * (1 - s2t13NormalMin) * 4 * s2t12NormalMin * (1 - s2t12NormalMin) + 4 * s2t13NormalMin * (1 - s2t13NormalMin));
  oscillation.averageSurvivalProbabilityNormalMin =
    1 - 0.5 * ((1 - s2t13NormalMax) * (1 - s2t13NormalMax) * 4 * s2t12NormalMax * (1 - s2t12NormalMax) + 4 * s2t13NormalMax * (1 - s2t13NormalMax));
  oscillation.averageSurvivalProbabilityInverted =
    1 - 0.5 * ((1 - s2t13Inverted) * (1 - s2t13Inverted) * 4 * s2t12Inverted * (1 - s2t12Inverted) + 4 * s2t13Inverted * (1 - s2t13Inverted));
  oscillation.averageSurvivalProbabilityInvertedMax =
    1 - 0.5 * ((1 - s2t13InvertedMin) * (1 - s2t13InvertedMin) * 4 * s2t12InvertedMin * (1 - s2t12InvertedMin) + 4 * s2t13InvertedMin * (1 - s2t13InvertedMin));
  oscillation.averageSurvivalProbabilityInvertedMin =
    1 - 0.5 * ((1 - s2t13InvertedMax) * (1 - s2t13InvertedMax) * 4 * s2t12InvertedMax * (1 - s2t12InvertedMax) + 4 * s2t13InvertedMax * (1 - s2t13InvertedMax));
  oscillation.averageSurvivalProbability = 
    oscillation.massOrdering === MassOrdering.Normal
      ? oscillation.averageSurvivalProbabilityNormal
      : oscillation.averageSurvivalProbabilityInverted;

  // reinit functions
  oscillation.normalNeutrinoFlavor = (Ev: number, dist: number): number => {
    const oscarg21 = 1.27 * dmsq21Normal * dist * 1000;
    const oscarg31 = 1.27 * dmsq31Normal * dist * 1000;
    const oscarg32 = 1.27 * dmsq32Normal * dist * 1000;

    const supr21 = c4t13Normal * s2t12Normal * (1 - s2t12Normal) * 4 * Math.sin(oscarg21 / Ev) ** 2;
    const supr31 = s22t13Normal * (1 - s2t12Normal) * Math.sin(oscarg31 / Ev) ** 2;
    const supr32 = s22t13Normal * s2t12Normal * Math.sin(oscarg32 / Ev) ** 2;

    return 1 - supr21 - supr31 - supr32;
  };
  oscillation.normalNeutrinoOscillationSpectrum = memoize(
    (dist: number): Float64Array => {
      return bins.map((Ev) =>
        oscillation.normalNeutrinoFlavor(Ev, dist)
      );
    }
  );

  oscillation.invertedNeutrinoFlavor = (Ev: number, dist: number): number => {
    const oscarg21 = 1.27 * dmsq21Inverted * dist * 1000;
    const oscarg31 = 1.27 * dmsq31Inverted * dist * 1000;
    const oscarg32 = 1.27 * dmsq32Inverted * dist * 1000;

    const supr21 = c4t13Inverted * s2t12Inverted * (1 - s2t12Inverted) * 4 * Math.sin(oscarg21 / Ev) ** 2;
    const supr31 = s22t13Inverted * (1 - s2t12Inverted) * Math.sin(oscarg31 / Ev) ** 2;
    const supr32 = s22t13Inverted * s2t12Inverted * Math.sin(oscarg32 / Ev) ** 2;

    return 1 - supr21 - supr31 - supr32;
  };
  oscillation.invertedNeutrinoOscillationSpectrum = memoize(
    (dist: number): Float64Array => {
      return bins.map((Ev) =>
        oscillation.invertedNeutrinoFlavor(Ev, dist)
      );
    }
  );

  oscillation.neutrinoOscillationSpectrum =
    oscillation.massOrdering === MassOrdering.Normal
      ? oscillation.normalNeutrinoOscillationSpectrum
      : oscillation.invertedNeutrinoOscillationSpectrum;
  return oscillation;
}

let arg: keyof VariableOscillationParams;
for (arg in defaultOscillationParams){
  let value = defaultOscillationParams[arg]
  oscillation = oscillationReducer(oscillation, {arg:arg, value:value})
}

export const {
  s2t12Normal,
  s2t12NormalMin,
  s2t12NormalMax,
  s2t12Inverted,
  s2t12InvertedMin,
  s2t12InvertedMax,
  dmsq21Normal,
  dmsq21Inverted,
  s2t13Normal,
  s2t13NormalMin,
  s2t13NormalMax,
  s2t13Inverted,
  s2t13InvertedMin,
  s2t13InvertedMax,
  dmsq32Normal,
  dmsq32Inverted,
  dmsq31Normal,
  dmsq31Inverted,
  c4t13Normal,
  c4t13Inverted,
  s22t13Normal, 
  s22t13Inverted,
  averageSurvivalProbabilityNormal,
  averageSurvivalProbabilityNormalMax,
  averageSurvivalProbabilityNormalMin,
  averageSurvivalProbabilityInverted,
  averageSurvivalProbabilityInvertedMax,
  averageSurvivalProbabilityInvertedMin,
  normalNeutrinoOscillationSpectrum,
  invertedNeutrinoOscillationSpectrum
} = oscillation;
