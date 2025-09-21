'use client';

import { useDeviceProvider } from '@/providers/device-provider';

import DesktopExperiences from './desktop';
import MobileExperiences from './mobile';

const Experiences: FC = () => {
  const { isMobile } = useDeviceProvider();

  return isMobile ? <MobileExperiences /> : <DesktopExperiences />;
};

export default Experiences;
