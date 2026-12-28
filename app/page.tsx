"use client";
import { useMemo, useState } from "react";
import { ChefHat, Search, Globe2, Sparkles, Heart, Languages, UtensilsCrossed } from "lucide-react";
import RecipeCard from "@/components/RecipeCard";
import { countries, recipes } from "@/lib/recipes";

const continents = ["الكل", "آسيا", "أوروبا", "أفريقيا", "أمريكا الشمالية", "أمريكا الجنوبية"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("الكل");
  const [continent, setContinent] = useState("الكل");
  const [language, setLanguage] = useState("العربية");
  const [ingredients, setIngredients] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const filtered = useMemo(() => recipes.filter(r => {
    const q = query.trim().toLowerCase();
    const matchQuery = !q || [r.title, r.originalTitle, r.country, r.description, ...r.tags].join(" ").toLowerCase().includes(q);
    const matchCountry = country === "الكل" || r.country === country;
    const countryInfo = countries.find(c => c.name === r.country);
    const matchContinent = continent === "الكل" || countryInfo?.continent === continent;
    return matchQuery && matchCountry && matchContinent;
  }), [query, country, continent]);

  function findByIngredients() {
    const words = ingredients.split(/[،,]/).map(x => x.trim()).filter(Boolean);
    if (!words.length) { setSuggestions([]); return; }
    const ranked = recipes.map(r => {
      const all = r.ingredients.map(i => i.name.toLowerCase()).join(" ");
      const matched = words.filter(w => all.includes(w.toLowerCase())).length;
      return { recipe: r, matched };
    }).filter(x => x.matched > 0).sort((a,b) => b.matched-a.matched);
    setSuggestions(ranked.slice(0,4).map(x => x.recipe.slug));
  }
  function toggleFavorite(id: string) {
    setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  }

  return <main>
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-icon"><ChefHat/></span><span>مذاقات العالم<small>موسوعة من مطابخ العالم</small></span></a>
      <nav><a href="#countries">الدول والمطابخ</a><a href="#recipes">الوصفات</a><a href="#smart">مساعد المكونات</a></nav>
      <label className="language-select"><Languages size={17}/><select value={language} onChange={e=>setLanguage(e.target.value)}><option>العربية</option><option>English</option><option>Français</option><option>Türkçe</option><option>Español</option></select></label>
    </header>

    <section className="hero">
      <div className="hero-content">
        <span className="eyebrow"><Globe2 size={16}/> نكهات من كل مكان</span>
        <h1>العالم على<br/><em>مائدتك.</em></h1>
        <p>اكتشف أطباق الشعوب، تعرّف إلى أسرارها، واطبخ بثقة حتى عندما لا تتوفر كل المكونات.</p>
        <div className="hero-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن وصفة أو بلد أو مكوّن..."/><button onClick={()=>document.getElementById("recipes")?.scrollIntoView({behavior:"smooth"})}>اكتشف</button></div>
        <div className="hero-stats"><span><b>{recipes.length}+</b> وصفات تجريبية</span><span><b>{countries.length}+</b> مطبخاً في الدليل</span><span><b>6</b> قارات وتصنيفات</span></div>
      </div>
      <div className="hero-photo"><div className="photo-note"><Sparkles size={17}/> وصفات من ثقافات العالم</div></div>
    </section>

    <section className="section country-section" id="countries">
      <div className="section-heading"><div><span className="eyebrow">رحلة حول العالم</span><h2>اختر مطبخاً واكتشف قصته</h2></div><span className="muted">تصفح حسب القارة والدولة</span></div>
      <div className="continent-tabs">{continents.map(c=><button key={c} className={continent===c?"active":""} onClick={()=>{setContinent(c);setCountry("الكل")}}>{c}</button>)}</div>
      <div className="country-grid">{countries.filter(c=>continent==="الكل"||c.continent===continent).map(c=><button key={c.code} className={`country-tile ${country===c.name?"selected":""}`} onClick={()=>{setCountry(country===c.name?"الكل":c.name);document.getElementById("recipes")?.scrollIntoView({behavior:"smooth"})}}><span className="country-code">{c.code}</span><b>{c.name}</b><small>{c.continent}</small></button>)}</div>
    </section>

    <section className="section smart-section" id="smart">
      <div className="smart-copy"><span className="eyebrow"><Sparkles size={16}/> مساعد المكونات</span><h2>ماذا لديك في المطبخ؟</h2><p>اكتب المكونات المتوفرة لديك، وسنقترح وصفات تحتوي عليها. هذه النسخة تعرض اقتراحات أولية من قاعدة الوصفات التجريبية.</p></div>
      <div className="ingredient-tool"><label>المكونات المتوفرة</label><textarea value={ingredients} onChange={e=>setIngredients(e.target.value)} placeholder="مثلاً: دجاج، أرز، بصل، طماطم..."/><button onClick={findByIngredients}>اعثر على وصفات مناسبة <Sparkles size={17}/></button>
        {suggestions.length>0&&<div className="suggestion-list">{suggestions.map(s=>{const r=recipes.find(x=>x.slug===s)!;return <a key={s} href={`/recipe/${s}`}>{r.title} <span>{r.country}</span></a>})}</div>}
      </div>
    </section>

    <section className="section" id="recipes">
      <div className="section-heading"><div><span className="eyebrow">من حول العالم</span><h2>{country==="الكل"?"وصفات تستحق التجربة":`وصفات من ${country}`}</h2></div><span className="muted">{filtered.length} نتيجة</span></div>
      <div className="filters"><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في الوصفات..."/></label><select value={country} onChange={e=>setCountry(e.target.value)}><option value="الكل">كل الدول</option>{countries.map(c=><option key={c.code}>{c.name}</option>)}</select><button onClick={()=>{setQuery("");setCountry("الكل");setContinent("الكل")}}>مسح الفلاتر</button></div>
      <div className="recipe-grid">{filtered.map(r=><div className="card-wrap" key={r.id}><RecipeCard recipe={r}/><button className={`favorite ${favorites.includes(r.id)?"favorited":""}`} aria-label="إضافة للمفضلة" onClick={()=>toggleFavorite(r.id)}><Heart size={18} fill={favorites.includes(r.id)?"currentColor":"none"}/></button></div>)}</div>
      {filtered.length===0&&<div className="empty">لم نعثر على وصفات مطابقة. جرّب تغيير البحث أو الفلاتر.</div>}
    </section>

    <footer><div className="brand"><span className="brand-icon"><ChefHat/></span><span>مذاقات العالم<small>كل مطبخ يحكي حكاية</small></span></div><p>موسوعة وصفات قابلة للتوسع. الوصفات الحالية أمثلة أولية وتحتاج مراجعة تحريرية قبل النشر العام.</p><span>© {new Date().getFullYear()} مذاقات العالم</span></footer>
  </main>;
}