import { Separator } from '@/components/ui/separator';
import { developmentCategories } from '@/data/tech-stacks/tools';

const DesktopTechStacks: FC = () => {
  return (
    <div className="mt-4">
      {developmentCategories.map((category, index) => {
        const { name, tools } = category;

        return (
          <div key={index.toString()} className="mb-18">
            <div className="text-xs text-zinc-400">{name}</div>
            <Separator className="mt-3 mb-4" />
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, toolIndex) => {
                const { name, description } = tool;

                return (
                  <div key={toolIndex.toString()} className="mb-3">
                    <div className="text-sm mb-2">{name}</div>
                    <div className="text-xs/6 text-zinc-400">{description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DesktopTechStacks;
