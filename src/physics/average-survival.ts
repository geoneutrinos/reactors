import { memoize } from 'lodash';

import {
    s2t12Normal,
    s2t12Inverted,
    s2t13Normal,
    s2t13Inverted,
    averageSurvivalProbabilityNormal,
    averageSurvivalProbabilityInverted,
} from "./neutrino-oscillation";

// Fit to global data including JUNO by M. Beccaria et al. 2026 arXiv:2612.18488
const s2t12NormalMin = s2t12Normal - 0.0056;
const s2t12NormalMax = s2t12Normal + 0.0057;

const s2t12InvertedMin = s2t12Inverted - 0.0056;
const s2t12InvertedMax = s2t12Inverted + 0.0057;

const s2t13NormalMin = s2t13Normal - 0.00055;
const s2t13NormalMax = s2t13Normal + 0.00054;

const s2t13InvertedMin = s2t13Inverted - 0.00060;
const s2t13InvertedMax = s2t13Inverted + 0.00048;

export const averageSurvivalProbabilityNormalMax =
    1 - 0.5 * ((1 - s2t13NormalMin) * (1 - s2t13NormalMin) * 4 * s2t12NormalMin * (1 - s2t12NormalMin) + 4 * s2t13NormalMin * (1 - s2t13NormalMin));

export const averageSurvivalProbabilityNormalMin =
    1 - 0.5 * ((1 - s2t13NormalMax) * (1 - s2t13NormalMax) * 4 * s2t12NormalMax * (1 - s2t12NormalMax) + 4 * s2t13NormalMax * (1 - s2t13NormalMax));

export const averageSurvivalProbabilityInvertedMax =
    1 - 0.5 * ((1 - s2t13InvertedMin) * (1 - s2t13InvertedMin) * 4 * s2t12InvertedMin * (1 - s2t12InvertedMin) + 4 * s2t13InvertedMin * (1 - s2t13InvertedMin));

export const averageSurvivalProbabilityInvertedMin =
    1 - 0.5 * ((1 - s2t13InvertedMax) * (1 - s2t13InvertedMax) * 4 * s2t12InvertedMax * (1 - s2t12InvertedMax) + 4 * s2t13InvertedMax * (1 - s2t13InvertedMax));

export const percentDifferenceNormalMax =
    (averageSurvivalProbabilityNormalMax - averageSurvivalProbabilityNormal) / averageSurvivalProbabilityNormal * 100;

export const percentDifferenceNormalMin =
    (averageSurvivalProbabilityNormalMin - averageSurvivalProbabilityNormal) / averageSurvivalProbabilityNormal * 100;

export const percentDifferenceInvertedMax =
    (averageSurvivalProbabilityInvertedMax - averageSurvivalProbabilityInverted) / averageSurvivalProbabilityInverted * 100;

export const percentDifferenceInvertedMin =
    (averageSurvivalProbabilityInvertedMin - averageSurvivalProbabilityInverted) / averageSurvivalProbabilityInverted * 100;
