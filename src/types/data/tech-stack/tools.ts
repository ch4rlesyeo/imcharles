export interface IDevelopmentCategoryTool {
  name: string;
  description: string;
}

export interface IDevelopmentCategory {
  name: string;
  tools: IDevelopmentCategoryTool[];
}
