import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock3, Users, ChefHat, ArrowRight, Lightbulb } from "lucide-react";
import { recipes } from "@/lib/recipes";

export function generateStaticParams() { return recipes.map(r => ({ slug: r.slug })); }

export default function RecipePage({ params }: { params: { slug: string } }) {
  const recipe = recipes.find(r => r.slug === params.slug);
  if (!recipe) notFound();
  return <main className="detail-page">
    <header className="topbar detail-nav"><Link className="brand" href="/"><span className="brand-icon"><ChefHat/></span><span>مذاقات العالم<small>موسوعة من مطابخ العالم</small></span></Link><Link href="/" className="back-link"><ArrowRight size={17}/> العودة للوصفات</Link></header>
    <div className="detail-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(20,24,20,.82),rgba(20,24,20,.18)),url(${recipe.image})`}}>
      <div><span className="eyebrow">{recipe.country} · {recipe.region}</span><h1>{recipe.title}</h1><div className="original-title light">{recipe.originalTitle}</div><p>{recipe.description}</p><div className="detail-meta"><span><Clock3/> {recipe.prepMinutes} دقيقة تحضير</span><span><Clock3/> {recipe.cookMinutes} دقيقة طهي</span><span><Users/> {recipe.servings} أشخاص</span><span>{recipe.difficulty}</span></div></div>
    </div>
    <div className="detail-layout">
      <aside className="ingredients-panel"><span className="eyebrow">جهّز مكوناتك</span><h2>المكونات</h2><p className="muted">الكميات تكفي {recipe.servings} أشخاص.</p>
        {recipe.ingredients.map((i,n)=><div className="ingredient-row" key={n}><div><b>{i.name}</b><small>{i.amount}</small></div>{i.substitutes?.length? <details><summary>بدائل المكون</summary><ul>{i.substitutes.map(s=><li key={s}>{s}</li>)}</ul></details>:null}</div>)}
      </aside>
      <article className="instructions"><span className="eyebrow">طريقة التحضير</span><h2>خطوة بخطوة</h2>{recipe.steps.map((s,n)=><div className="step" key={n}><span className="step-number">{String(n+1).padStart(2,"0")}</span><div><h3>{s.title}</h3><p>{s.description}</p></div></div>)}
        <div className="tips-box"><h3><Lightbulb/> أسرار نجاح الوصفة</h3><ul>{recipe.tips.map(t=><li key={t}>{t}</li>)}</ul></div>
        <div className="disclaimer">ملاحظة: تختلف الوصفات التقليدية بين البيوت والمناطق. راجع سلامة المكونات ودرجات الطهي، خصوصاً اللحوم والأسماك.</div>
      </article>
    </div>
    <footer><Link href="/">مذاقات العالم</Link><span>© {new Date().getFullYear()}</span></footer>
  </main>;
}