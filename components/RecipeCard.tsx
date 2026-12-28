"use client";
import Link from "next/link";
import { Clock3, Users } from "lucide-react";
import { Recipe } from "@/lib/types";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipe/${recipe.slug}`} className="recipe-card">
      <div className="recipe-image" style={{ backgroundImage: `url(${recipe.image})` }}>
        <span className="country-pill">{recipe.country}</span>
      </div>
      <div className="recipe-card-body">
        <div className="muted small">{recipe.category} · {recipe.region}</div>
        <h3>{recipe.title}</h3>
        <div className="original-title">{recipe.originalTitle}</div>
        <p>{recipe.description}</p>
        <div className="recipe-meta">
          <span><Clock3 size={15}/> {recipe.prepMinutes + recipe.cookMinutes} دقيقة</span>
          <span><Users size={15}/> {recipe.servings} أشخاص</span>
        </div>
      </div>
    </Link>
  );
}