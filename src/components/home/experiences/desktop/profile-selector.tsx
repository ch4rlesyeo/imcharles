import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { IProfileSelectorProps } from '@/types/data/experiences/profile';

import ProfileSelector from '../profile-selector';

import ProfileContent from './content';

const DesktopProfileSelector: FC<IProfileSelectorProps> = (props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="cursor-pointer">
          <ProfileSelector {...props} />
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="hidden">
          <DialogTitle></DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <ProfileContent {...props} />
      </DialogContent>
    </Dialog>
  );
};

export default DesktopProfileSelector;
