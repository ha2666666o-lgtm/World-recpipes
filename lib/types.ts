export type Ingredient = { name: string; amount: string; substitutes?: string[] };
export type Step = { title: string; description: string };
export type Recipe = {
  id: string; slug: string; title: string; originalTitle: string; country: string;
  countryCode: string; region: string; category: string; description: string;
  image: string; prepMinutes: number; cookMinutes: number; servings: number;
  difficulty: string; ingredients: Ingredient[]; steps: Step[];
  tips: string[]; tags: string[];
};