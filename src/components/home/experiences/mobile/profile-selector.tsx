import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer';
import { IProfileSelectorProps } from '@/types/data/experiences/profile';

import ProfileContent from '../profile-content';
import ProfileSelector from '../profile-selector';

const MobileProfileSelector: FC<IProfileSelectorProps> = (props) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <div className="cursor-pointer">
          <ProfileSelector {...props} />
        </div>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="hidden">
          <DrawerTitle></DrawerTitle>
          <DrawerDescription></DrawerDescription>
        </DrawerHeader>
        <ProfileContent {...props} />
      </DrawerContent>
    </Drawer>
  );
};

export default MobileProfileSelector;
