import { DialogContent } from '@/components/ui/dialog';
import { IProfileSelectorProps } from '@/types/data/experiences/profile';

import ProfileContent from '../profile-content';

const DesktopProfileContent: FC<IProfileSelectorProps> = (props) => {
  return (
    <DialogContent>
      <ProfileContent {...props} />
    </DialogContent>
  );
};

export default DesktopProfileContent;
