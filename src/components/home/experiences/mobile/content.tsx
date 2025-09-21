import { DrawerContent } from '@/components/ui/drawer';
import { IProfileSelectorProps } from '@/types/data/experiences/profile';

import ProfileContent from '../profile-content';

const MobileProfileContent: FC<IProfileSelectorProps> = (props) => {
  return (
    <DrawerContent>
      <ProfileContent {...props} />
    </DrawerContent>
  );
};

export default MobileProfileContent;
