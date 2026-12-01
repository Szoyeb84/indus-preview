const searchInput=document.querySelector("#app-search");
const appCards=[...document.querySelectorAll(".play-app-card[data-name]")];
const categoryButtons=[...document.querySelectorAll("[data-category-filter]")];
const shelves=[...document.querySelectorAll(".play-shelf")];
let activeCategory="all";
function filterStore(){
 const query=(searchInput?.value||"").trim().toLowerCase();
 appCards.forEach(card=>{
  const text=((card.dataset.search||"")+" "+(card.dataset.name||"")+" "+card.textContent).toLowerCase();
  const categoryMatch=activeCategory==="all"||card.dataset.category===activeCategory;
  card.hidden=!(categoryMatch&&(!query||text.includes(query)));
 });
 shelves.forEach(shelf=>{const cards=[...shelf.querySelectorAll(".play-app-card")];if(cards.length)shelf.hidden=cards.every(card=>card.hidden);});
}
categoryButtons.forEach(button=>button.addEventListener("click",()=>{
 activeCategory=button.dataset.categoryFilter||"all";
 categoryButtons.forEach(item=>{const selected=item===button;item.classList.toggle("active",selected);item.setAttribute("aria-pressed",String(selected));});
 filterStore();
}));
searchInput?.addEventListener("input",filterStore);
document.addEventListener("keydown",event=>{
 if(event.key==="/"&& !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)){event.preventDefault();searchInput?.focus();}
});
const appSlugs={"INDUS Notes":"indus-notes","StudySpark":"studyspark","PromptDesk":"promptdesk","PixelKit":"pixelkit","QuickConvert":"quickconvert","Arena Companion":"arena-companion"};
document.querySelectorAll("[data-open-app]").forEach(button=>button.addEventListener("click",()=>{
 const slug=appSlugs[button.dataset.openApp];
 if(slug)window.location.href="app.html?app="+encodeURIComponent(slug);
}));
