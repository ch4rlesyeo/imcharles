import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import Experiences from './experiences';
import TechStacks from './tech-stacks';
import TitleWithDescriptions from './title-with-descriptions';

const HomePage: FC = () => {
  return (
    <div className="px-4">
      <TitleWithDescriptions />
      <div className="py-6">
        <Tabs defaultValue="experiences">
          <TabsList>
            <TabsTrigger value="experiences">Experiences</TabsTrigger>
            <TabsTrigger value="techstacks">Tech Stacks</TabsTrigger>
          </TabsList>
          <TabsContent value="experiences">
            <Experiences />
          </TabsContent>
          <TabsContent value="techstacks">
            <TechStacks />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HomePage;
