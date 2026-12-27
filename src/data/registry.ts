import React from 'react';
import { BespokeStageProps, MesserLessonsMap, ObjectiveModule } from './types';
import rawMesserLessons from './generated/messerLessons.json';

// Domain 1 Data & Bespoke Vector Stages
import { OBJ_1_1 } from './objectives/domain1/obj_1_1';
import { OBJ_1_2 } from './objectives/domain1/obj_1_2';
import { OBJ_1_3 } from './objectives/domain1/obj_1_3';
import { OBJ_1_4 } from './objectives/domain1/obj_1_4';
import { Objective11VectorStage } from '../components/stages/domain1/Objective11VectorStage';
import { Objective12VectorStage } from '../components/stages/domain1/Objective12VectorStage';
import { Objective13VectorStage } from '../components/stages/domain1/Objective13VectorStage';
import { Objective14VectorStage } from '../components/stages/domain1/Objective14VectorStage';

// Domain 2 Data & Bespoke Vector Stages
import { OBJ_2_1 } from './objectives/domain2/obj_2_1';
import { OBJ_2_2 } from './objectives/domain2/obj_2_2';
import { OBJ_2_3 } from './objectives/domain2/obj_2_3';
import { OBJ_2_4 } from './objectives/domain2/obj_2_4';
import { OBJ_2_5 } from './objectives/domain2/obj_2_5';
import { Objective21VectorStage } from '../components/stages/domain2/Objective21VectorStage';
import { Objective22VectorStage } from '../components/stages/domain2/Objective22VectorStage';
import { Objective23VectorStage } from '../components/stages/domain2/Objective23VectorStage';
import { Objective24VectorStage } from '../components/stages/domain2/Objective24VectorStage';
import { Objective25VectorStage } from '../components/stages/domain2/Objective25VectorStage';

// Domain 3 Data & Bespoke Vector Stages
import { OBJ_3_1 } from './objectives/domain3/obj_3_1';
import { OBJ_3_2 } from './objectives/domain3/obj_3_2';
import { OBJ_3_3 } from './objectives/domain3/obj_3_3';
import { OBJ_3_4 } from './objectives/domain3/obj_3_4';
import { Objective31VectorStage } from '../components/stages/domain3/Objective31VectorStage';
import { Objective32VectorStage } from '../components/stages/domain3/Objective32VectorStage';
import { Objective33VectorStage } from '../components/stages/domain3/Objective33VectorStage';
import { Objective34VectorStage } from '../components/stages/domain3/Objective34VectorStage';

// Domain 4 Data & Bespoke Vector Stages (4.4 keeps flagship Objective44VectorStage)
import { OBJ_4_1 } from './objectives/domain4/obj_4_1';
import { OBJ_4_2 } from './objectives/domain4/obj_4_2';
import { OBJ_4_3 } from './objectives/domain4/obj_4_3';
import { OBJ_4_4 } from './objectives/domain4/obj_4_4';
import { OBJ_4_5 } from './objectives/domain4/obj_4_5';
import { OBJ_4_6 } from './objectives/domain4/obj_4_6';
import { OBJ_4_7 } from './objectives/domain4/obj_4_7';
import { OBJ_4_8 } from './objectives/domain4/obj_4_8';
import { OBJ_4_9 } from './objectives/domain4/obj_4_9';
import { Objective41VectorStage } from '../components/stages/domain4/Objective41VectorStage';
import { Objective42VectorStage } from '../components/stages/domain4/Objective42VectorStage';
import { Objective43VectorStage } from '../components/stages/domain4/Objective43VectorStage';
import { Objective44VectorStage } from '../components/Objective44VectorStage';
import { Objective45VectorStage } from '../components/stages/domain4/Objective45VectorStage';
import { Objective46VectorStage } from '../components/stages/domain4/Objective46VectorStage';
import { Objective47VectorStage } from '../components/stages/domain4/Objective47VectorStage';
import { Objective48VectorStage } from '../components/stages/domain4/Objective48VectorStage';
import { Objective49VectorStage } from '../components/stages/domain4/Objective49VectorStage';

// Domain 5 Data & Bespoke Vector Stages
import { OBJ_5_1 } from './objectives/domain5/obj_5_1';
import { OBJ_5_2 } from './objectives/domain5/obj_5_2';
import { OBJ_5_3 } from './objectives/domain5/obj_5_3';
import { OBJ_5_4 } from './objectives/domain5/obj_5_4';
import { OBJ_5_5 } from './objectives/domain5/obj_5_5';
import { OBJ_5_6 } from './objectives/domain5/obj_5_6';
import { Objective51VectorStage } from '../components/stages/domain5/Objective51VectorStage';
import { Objective52VectorStage } from '../components/stages/domain5/Objective52VectorStage';
import { Objective53VectorStage } from '../components/stages/domain5/Objective53VectorStage';
import { Objective54VectorStage } from '../components/stages/domain5/Objective54VectorStage';
import { Objective55VectorStage } from '../components/stages/domain5/Objective55VectorStage';
import { Objective56VectorStage } from '../components/stages/domain5/Objective56VectorStage';

export const MESSER_LESSONS: MesserLessonsMap = rawMesserLessons as MesserLessonsMap;

export const OBJECTIVES_REGISTRY: ObjectiveModule[] = [
  OBJ_1_1,
  OBJ_1_2,
  OBJ_1_3,
  OBJ_1_4,
  OBJ_2_1,
  OBJ_2_2,
  OBJ_2_3,
  OBJ_2_4,
  OBJ_2_5,
  OBJ_3_1,
  OBJ_3_2,
  OBJ_3_3,
  OBJ_3_4,
  OBJ_4_1,
  OBJ_4_2,
  OBJ_4_3,
  OBJ_4_4,
  OBJ_4_5,
  OBJ_4_6,
  OBJ_4_7,
  OBJ_4_8,
  OBJ_4_9,
  OBJ_5_1,
  OBJ_5_2,
  OBJ_5_3,
  OBJ_5_4,
  OBJ_5_5,
  OBJ_5_6,
];

export const STAGE_REGISTRY: Record<string, React.ComponentType<BespokeStageProps>> = {
  '1.1': Objective11VectorStage,
  '1.2': Objective12VectorStage,
  '1.3': Objective13VectorStage,
  '1.4': Objective14VectorStage,
  '2.1': Objective21VectorStage,
  '2.2': Objective22VectorStage,
  '2.3': Objective23VectorStage,
  '2.4': Objective24VectorStage,
  '2.5': Objective25VectorStage,
  '3.1': Objective31VectorStage,
  '3.2': Objective32VectorStage,
  '3.3': Objective33VectorStage,
  '3.4': Objective34VectorStage,
  '4.1': Objective41VectorStage,
  '4.2': Objective42VectorStage,
  '4.3': Objective43VectorStage,
  '4.4': Objective44VectorStage,
  '4.5': Objective45VectorStage,
  '4.6': Objective46VectorStage,
  '4.7': Objective47VectorStage,
  '4.8': Objective48VectorStage,
  '4.9': Objective49VectorStage,
  '5.1': Objective51VectorStage,
  '5.2': Objective52VectorStage,
  '5.3': Objective53VectorStage,
  '5.4': Objective54VectorStage,
  '5.5': Objective55VectorStage,
  '5.6': Objective56VectorStage,
};

export const getObjectiveByCode = (code: string): ObjectiveModule =>
  OBJECTIVES_REGISTRY.find((o) => o.code === code) ?? OBJ_4_4;

export const getStageForCode = (code: string): React.ComponentType<BespokeStageProps> =>
  STAGE_REGISTRY[code] ?? Objective44VectorStage;

export const getAdjacentObjectives = (code: string) => {
  const idx = OBJECTIVES_REGISTRY.findIndex((o) => o.code === code);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? OBJECTIVES_REGISTRY[idx - 1] : null,
    next: idx < OBJECTIVES_REGISTRY.length - 1 ? OBJECTIVES_REGISTRY[idx + 1] : null,
  };
};
