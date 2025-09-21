'use client';

import { useDeviceProvider } from '@/providers/device-provider';

import DesktopTechStacks from './desktop';
import MobileTechStacks from './mobile';

const TechStacks: FC = () => {
  const { isMobile } = useDeviceProvider();

  return isMobile ? <MobileTechStacks /> : <DesktopTechStacks />;
};

export default TechStacks;
