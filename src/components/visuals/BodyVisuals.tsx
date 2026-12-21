import React from 'react';
import type { ExploreLab, InteractiveLabId } from '../../types/science';
import { DiscoveryLab } from './DiscoveryLab';
import {
  MusclesVisual,
  SkeletonVisual,
  type VisualProps,
} from './SkeletonAndMusclesLabs';
import { HeartVisual, LungsVisual } from './HeartAndLungsLabs';
import {
  BrainVisual,
  DigestionVisual,
  ImmuneVisual,
} from './DigestionBrainImmuneLabs';

export { SkeletonVisual, MusclesVisual } from './SkeletonAndMusclesLabs';
export { HeartVisual, LungsVisual } from './HeartAndLungsLabs';
export { DigestionVisual, BrainVisual, ImmuneVisual } from './DigestionBrainImmuneLabs';
export { FullBodyExplorer, ProfessorPip } from './FullBodyExplorer';

export const LessonVisualStage: React.FC<
  VisualProps & { labId: InteractiveLabId; explore?: ExploreLab; accentHex?: string }
> = ({ labId, explore, accentHex, ...props }) => {
  switch (labId) {
    case 'explore':
      return explore ? <DiscoveryLab lab={explore} accentHex={accentHex ?? '#6366F1'} {...props} /> : null;
    case 'skeleton':
      return <SkeletonVisual {...props} />;
    case 'muscles':
      return <MusclesVisual {...props} />;
    case 'heart':
      return <HeartVisual {...props} />;
    case 'lungs':
      return <LungsVisual {...props} />;
    case 'digestion':
      return <DigestionVisual {...props} />;
    case 'brain':
      return <BrainVisual {...props} />;
    case 'immune':
      return <ImmuneVisual {...props} />;
  }
};
