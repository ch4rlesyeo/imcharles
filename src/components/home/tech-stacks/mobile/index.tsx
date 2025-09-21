import { developmentCategories } from '@/data/tech-stacks/tools';

const MobileTechStacks: FC = () => {
  return (
    <div className="mt-4">
      {developmentCategories.map((category, index) => {
        const { name, tools } = category;

        return (
          <div key={index.toString()} className="mb-14">
            <div className="text-xs mb-4 text-zinc-400">{name}</div>
            <div>
              {tools.map((tool, toolIndex) => {
                const { name } = tool;

                return (
                  <div key={toolIndex.toString()} className="mb-3">
                    <div className="text-sm">{name}</div>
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

export default MobileTechStacks;
